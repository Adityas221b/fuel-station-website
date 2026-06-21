import Link from "next/link";
import { navLinks } from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-midnight/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col">
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.42em] text-white/50">Indian Oil</span>
          <span className="text-base font-semibold tracking-tight text-white sm:text-lg">Shiv Shambu Filling Station</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-white/68 transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href={buildWhatsAppUrl("Hello, I want to enquire about Shiv Shambu Filling Station, Rohtak.")} className="hidden rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-indianOrange/40 hover:text-white sm:inline-flex" target="_blank" rel="noreferrer">
            WhatsApp
          </Link>
          <Link href="/contact" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-midnight transition hover:bg-indianOrange hover:text-white">
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}