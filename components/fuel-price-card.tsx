"use client";

import { useEffect, useState } from "react";

type FuelPriceRecord = {
  fuel_type: string;
  city: string;
  price: number;
  currency: string;
  unit: string;
  source_url: string;
  fetched_on: string;
  updated_on: string;
};

type FuelPricesResponse = {
  city: string;
  state?: string;
  country?: string;
  updatedOn: string;
  prices: Record<string, FuelPriceRecord>;
  source?: string;
};

export function FuelPriceCard() {
  const [data, setData] = useState<FuelPricesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadPrices() {
      try {
        const response = await fetch(`/api/fuel-prices`, { cache: "no-store" });
        if (!response.ok) {
          throw new Error("Failed to load fuel prices");
        }
        const payload = (await response.json()) as FuelPricesResponse;
        if (active) {
          setData(payload);
          setError(null);
          setLoading(false);
        }
      } catch {
        if (active) {
          setError("Live fuel pricing is temporarily unavailable.");
          setLoading(false);
        }
      }
    }

    loadPrices();
    const timer = window.setInterval(loadPrices, 24 * 60 * 60 * 1000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div className="glass-panel rounded-[2rem] p-6 soft-shadow">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/45">Daily fuel prices</p>
      <h3 className="mt-3 text-2xl font-semibold text-white">Rohtak rates updated daily</h3>
      <p className="mt-2 text-sm leading-7 text-white/62">Live prices are fetched from a public Rohtak fuel-price source and refreshed once per day.</p>

      {loading ? <p className="mt-6 text-sm text-white/60">Loading today’s petrol and diesel prices...</p> : null}
      {error ? <p className="mt-6 text-sm text-red-300">{error}</p> : null}

      {data ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <PriceTile label="Petrol" record={data.prices.petrol} />
          <PriceTile label="Diesel" record={data.prices.diesel} />
          <div className="sm:col-span-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/55">
            Updated for {data.city}{data.state ? `, ${data.state}` : ""} on {new Date(data.updatedOn).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
            {data.source ? ` · ${data.source}` : ""}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function PriceTile({ label, record }: { label: string; record: FuelPriceRecord }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-[#0c1222] p-4">
      <p className="text-xs uppercase tracking-[0.3em] text-white/45">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-white">₹{record.price.toFixed(2)}</p>
      <p className="mt-2 text-sm text-white/60">{record.city} · {record.unit}</p>
    </div>
  );
}