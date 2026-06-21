import { NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export async function GET() {
  try {
    const response = await fetch(`${BACKEND_BASE_URL}/api/fuel-prices`, { cache: "no-store" });

    if (!response.ok) {
      return NextResponse.json({ error: "Failed to load fuel prices" }, { status: response.status });
    }

    const payload = await response.json();
    return NextResponse.json(payload, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Fuel prices unavailable" }, { status: 503 });
  }
}