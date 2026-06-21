import Link from "next/link";
import { navLinks } from "@/lib/site-data";
import { buildGoogleMapsUrl, buildWhatsAppUrl } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-black/20">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indianOrange/80">Shiv Shambu Filling Station</p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/68">
            A premium Indian Oil highway stop in Rohtak built for travelers, commercial vehicles, and local drivers who want dependable fuel, practical amenities, and a clean, trusted experience.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-white/70">Navigate</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/68">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-white/70">Connect</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/68">
            <Link href={buildWhatsAppUrl("Hello, I want to contact Shiv Shambu Filling Station, Rohtak.")} target="_blank" rel="noreferrer" className="transition hover:text-white">
              WhatsApp
            </Link>
            <Link href={buildGoogleMapsUrl("Shiv Shambu Filling Station Rohtak Haryana India")} target="_blank" rel="noreferrer" className="transition hover:text-white">
              Google Maps
            </Link>
            <Link href="tel:+919034440014" className="transition hover:text-white">
              +91 9034440014
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}