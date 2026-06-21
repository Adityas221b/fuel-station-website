import { NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const target = new URL(`${BACKEND_BASE_URL}/api/whatsapp/apply-link`);
  url.searchParams.forEach((value, key) => target.searchParams.set(key, value));

  const response = await fetch(target.toString(), { cache: "no-store" });
  if (!response.ok) {
    return NextResponse.redirect(new URL("/", request.url), 302);
  }

  const payload = (await response.json()) as { whatsappUrl?: string };
  if (!payload.whatsappUrl) {
    return NextResponse.redirect(new URL("/", request.url), 302);
  }

  return NextResponse.redirect(payload.whatsappUrl, 302);
}