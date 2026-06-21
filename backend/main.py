from __future__ import annotations

import csv
import json
import re
from dataclasses import asdict, dataclass
from datetime import date, datetime, timezone
import os
from pathlib import Path
from typing import Any
from urllib.request import Request, urlopen

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from pydantic import BaseModel, Field


ROHTAK_PETROL_URL = "https://www.goodreturns.in/petrol-price-in-rohtak.html"
ROHTAK_DIESEL_URL = "https://www.goodreturns.in/diesel-price-in-rohtak.html"
FUEL_API_BASE_URL = os.getenv("INDIANAPI_FUEL_API_BASE_URL", "https://fuel.indianapi.in").rstrip("/")
FUEL_API_KEY = os.getenv("INDIANAPI_FUEL_API_KEY", "").strip()
FUEL_LOCATION_TYPE = os.getenv("INDIANAPI_FUEL_LOCATION_TYPE", "state").strip().lower()
FUEL_LOCATION_NAME = os.getenv("INDIANAPI_FUEL_LOCATION_NAME", "haryana").strip().lower()
CSV_LOG_PATH = Path(os.getenv("SSFS_CSV_LOG_PATH", "data/entries.csv"))
WHATSAPP_NUMBER = os.getenv("SSFS_WHATSAPP_NUMBER", "919034440014").strip()


class Inquiry(BaseModel):
    fullName: str = Field(min_length=1)
    phoneNumber: str = Field(min_length=1)
    subject: str = Field(min_length=1)
    message: str = Field(min_length=1)


class CareerApplication(BaseModel):
    fullName: str = Field(min_length=1)
    phoneNumber: str = Field(min_length=1)
    location: str = Field(min_length=1)
    experience: str = Field(min_length=1)
    preferredRole: str = Field(min_length=1)


class WhatsAppOrder(BaseModel):
    name: str = Field(min_length=1)
    phoneNumber: str = Field(min_length=1)
    fuelType: str = Field(min_length=1)
    quantity: str = Field(min_length=1)
    deliveryLocation: str = Field(min_length=1)


class WhatsAppCareer(BaseModel):
    fullName: str = Field(min_length=1)
    phoneNumber: str = Field(min_length=1)
    profession: str = Field(min_length=1)
    experience: str = Field(min_length=1)


@dataclass
class FuelPriceRecord:
    fuel_type: str
    city: str
    price: float
    currency: str
    unit: str
    source_url: str
    fetched_on: str
    updated_on: str


@dataclass
class FuelPriceResponse:
    city: str
    state: str
    country: str
    source_url: str
    fetched_on: str
    updated_on: str
    petrol: FuelPriceRecord
    diesel: FuelPriceRecord


app = FastAPI(title="Shiv Shambu Filling Station API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

inquiries: list[dict[str, Any]] = []
applications: list[dict[str, Any]] = []
price_cache: dict[str, FuelPriceRecord] = {}
price_cache_date: str | None = None


def _ensure_csv_header() -> None:
    CSV_LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    if CSV_LOG_PATH.exists() and CSV_LOG_PATH.stat().st_size > 0:
        return

    with CSV_LOG_PATH.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["timestamp", "entry_type", "name", "phoneNumber", "category", "details"])


def _append_csv_row(entry_type: str, name: str, phone_number: str, category: str, details: str) -> None:
    _ensure_csv_header()
    with CSV_LOG_PATH.open("a", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow([datetime.now(timezone.utc).isoformat(), entry_type, name, phone_number, category, details])


def _whatsapp_url(message: str) -> str:
    return f"https://wa.me/{WHATSAPP_NUMBER}?text={message}"


def _fetch_html(url: str) -> str:
    request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urlopen(request, timeout=15) as response:
        return response.read().decode("utf-8", "ignore")


def _fetch_json(url: str) -> dict[str, Any]:
    headers: dict[str, str] = {"Accept": "application/json"}
    if FUEL_API_KEY:
        headers["x-api-key"] = FUEL_API_KEY

    request = Request(url, headers=headers)
    with urlopen(request, timeout=20) as response:
        return json.loads(response.read().decode("utf-8", "ignore"))


def _fetch_json_list(url: str) -> list[dict[str, Any]]:
    payload = _fetch_json(url)
    if isinstance(payload, list):
        return [item for item in payload if isinstance(item, dict)]
    if isinstance(payload, dict):
        for key in ("data", "results", "items", "prices"):
            value = payload.get(key)
            if isinstance(value, list):
                return [item for item in value if isinstance(item, dict)]
    raise ValueError("Expected a JSON array from IndianAPI")


def _extract_price(html: str) -> float:
    patterns = [
        r"current(?:\s+)?(?:petrol|diesel)?(?:\s+)?price.*?(\d+\.\d{2})",
        r"Rs\.?\s*(\d+\.\d{2})",
        r"\b(\d+\.\d{2})\b",
    ]
    for pattern in patterns:
        match = re.search(pattern, html, re.IGNORECASE | re.DOTALL)
        if match:
            return float(match.group(1))
    raise ValueError("Unable to extract price from source page")


def _price_from_source(url: str, fuel_type: str) -> FuelPriceRecord:
    html = _fetch_html(url)
    price = _extract_price(html)
    today = datetime.now(timezone.utc).date().isoformat()
    return FuelPriceRecord(
        fuel_type=fuel_type,
        city="Rohtak, Haryana",
        price=price,
        currency="INR",
        unit="per litre",
        source_url=url,
        fetched_on=today,
        updated_on=datetime.now(timezone.utc).isoformat(),
    )


def _normalize_location_name(item: dict[str, Any]) -> str:
    return str(item.get("city") or item.get("name") or item.get("state") or "").strip().lower()


def _select_indianapi_location(rows: list[dict[str, Any]], preferred_name: str) -> dict[str, Any]:
    if not rows:
        raise ValueError("IndianAPI returned no rows")

    if preferred_name:
        for row in rows:
            if preferred_name in _normalize_location_name(row):
                return row

    return rows[0]


def _price_from_indianapi() -> FuelPriceResponse:
    endpoint = f"{FUEL_API_BASE_URL}/live_fuel_price?fuel_type={{fuel_type}}&location_type={FUEL_LOCATION_TYPE}"
    updated_on = datetime.now(timezone.utc).isoformat()

    def read_price(fuel_type: str) -> dict[str, Any]:
        url = endpoint.format(fuel_type=fuel_type)
        rows = _fetch_json_list(url)
        chosen = _select_indianapi_location(rows, FUEL_LOCATION_NAME)
        return {"url": url, "row": chosen}

    petrol_payload = read_price("petrol")
    diesel_payload = read_price("diesel")

    petrol_row = petrol_payload["row"]
    diesel_row = diesel_payload["row"]
    fetched_on = str(petrol_row.get("applicableOn") or diesel_row.get("applicableOn") or date.today().isoformat())
    city_name = str(petrol_row.get("city") or diesel_row.get("city") or "Rohtak")

    def build_record(fuel_type: str, row: dict[str, Any], source_url: str) -> FuelPriceRecord:
        return FuelPriceRecord(
            fuel_type=fuel_type,
            city=str(row.get("city") or city_name),
            price=float(row["price"]),
            currency="INR",
            unit="litre",
            source_url=source_url,
            fetched_on=fetched_on,
            updated_on=updated_on,
        )

    return FuelPriceResponse(
        city=city_name,
        state=str(FUEL_LOCATION_NAME).title(),
        country="India",
        source_url=petrol_payload["url"],
        fetched_on=fetched_on,
        updated_on=updated_on,
        petrol=build_record("petrol", petrol_row, petrol_payload["url"]),
        diesel=build_record("diesel", diesel_row, diesel_payload["url"]),
    )


def refresh_price_cache(force: bool = False) -> dict[str, FuelPriceRecord]:
    global price_cache_date, price_cache
    today = date.today().isoformat()
    if not force and price_cache and price_cache_date == today:
        return price_cache

    try:
        if FUEL_API_KEY:
            api_prices = _price_from_indianapi()
            price_cache = {
                "petrol": api_prices.petrol,
                "diesel": api_prices.diesel,
            }
        else:
            price_cache = {
                "petrol": _price_from_source(ROHTAK_PETROL_URL, "petrol"),
                "diesel": _price_from_source(ROHTAK_DIESEL_URL, "diesel"),
            }
    except Exception:
        try:
            price_cache = {
                "petrol": _price_from_source(ROHTAK_PETROL_URL, "petrol"),
                "diesel": _price_from_source(ROHTAK_DIESEL_URL, "diesel"),
            }
        except Exception:
            if not price_cache:
                now = datetime.now(timezone.utc).isoformat()
                price_cache = {
                    "petrol": FuelPriceRecord("petrol", "Rohtak, Haryana", 103.03, "INR", "per litre", ROHTAK_PETROL_URL, today, now),
                    "diesel": FuelPriceRecord("diesel", "Rohtak, Haryana", 95.67, "INR", "per litre", ROHTAK_DIESEL_URL, today, now),
                }
    price_cache_date = today
    return price_cache


@app.on_event("startup")
def warm_price_cache() -> None:
    refresh_price_cache(force=True)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/whatsapp/order")
def whatsapp_order(
    name: str = Query(...),
    phoneNumber: str = Query(default=""),
    fuelType: str = Query(...),
    quantity: str = Query(...),
    deliveryLocation: str = Query(...),
) -> RedirectResponse:
    details = f"Fuel: {fuelType}; Quantity: {quantity}; Delivery: {deliveryLocation}"
    _append_csv_row("order", name, phoneNumber, fuelType, details)
    message = (
        f"Hello Shiv Shambu Filling Station, I want to place a {fuelType} order. "
        f"Quantity: {quantity}. Location: {deliveryLocation}. My name: {name}. Phone: {phoneNumber}."
    )
    return RedirectResponse(_whatsapp_url(message), status_code=307)


@app.get("/api/whatsapp/order-link")
def whatsapp_order_link(
    name: str = Query(...),
    phoneNumber: str = Query(default=""),
    fuelType: str = Query(...),
    quantity: str = Query(...),
    deliveryLocation: str = Query(...),
) -> dict[str, str]:
    details = f"Fuel: {fuelType}; Quantity: {quantity}; Delivery: {deliveryLocation}"
    _append_csv_row("order", name, phoneNumber, fuelType, details)
    message = (
        f"Hello Shiv Shambu Filling Station, I want to place a {fuelType} order. "
        f"Quantity: {quantity}. Location: {deliveryLocation}. My name: {name}. Phone: {phoneNumber}."
    )
    return {"whatsappUrl": _whatsapp_url(message)}


@app.get("/api/whatsapp/apply")
def whatsapp_apply(
    fullName: str = Query(...),
    phoneNumber: str = Query(...),
    profession: str = Query(...),
    experience: str = Query(...),
) -> RedirectResponse:
    details = f"Profession: {profession}; Experience: {experience}"
    _append_csv_row("career", fullName, phoneNumber, profession, details)
    message = (
        f"Hello Shiv Shambu Filling Station, I want to apply for work. "
        f"Name: {fullName}. Phone: {phoneNumber}. Profession: {profession}. Experience: {experience}."
    )
    return RedirectResponse(_whatsapp_url(message), status_code=307)


@app.get("/api/whatsapp/apply-link")
def whatsapp_apply_link(
    fullName: str = Query(...),
    phoneNumber: str = Query(...),
    profession: str = Query(...),
    experience: str = Query(...),
) -> dict[str, str]:
    details = f"Profession: {profession}; Experience: {experience}"
    _append_csv_row("career", fullName, phoneNumber, profession, details)
    message = (
        f"Hello Shiv Shambu Filling Station, I want to apply for work. "
        f"Name: {fullName}. Phone: {phoneNumber}. Profession: {profession}. Experience: {experience}."
    )
    return {"whatsappUrl": _whatsapp_url(message)}


@app.get("/api/fuel-prices")
def get_fuel_prices() -> dict[str, Any]:
    prices = refresh_price_cache()
    return {
        "city": prices["petrol"].city,
        "state": "Haryana",
        "country": "India",
        "updatedOn": datetime.now(timezone.utc).isoformat(),
        "prices": {name: asdict(record) for name, record in prices.items()},
        "source": "IndianAPI Fuel Price API" if FUEL_API_KEY else "Fallback cache",
    }


@app.post("/api/inquiries")
def submit_inquiry(payload: Inquiry) -> dict[str, str]:
    inquiries.append(payload.model_dump())
    return {"status": "received"}


@app.post("/api/careers")
def submit_career_application(payload: CareerApplication) -> dict[str, str]:
    applications.append(payload.model_dump())
    return {"status": "received"}