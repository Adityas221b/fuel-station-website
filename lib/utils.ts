export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/919034440014?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function apiBaseUrl() {
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
}