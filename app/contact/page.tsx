import Link from "next/link";
import { Reveal } from "@/components/motion";
import { SectionTitle } from "@/components/section-title";
import { buildGoogleMapsUrl, buildWhatsAppUrl } from "@/lib/utils";

export default function ContactPage() {
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
      <Reveal>
        <SectionTitle eyebrow="Contact" title="Easy navigation, quick contact, real highway support" description="Use the map, call the phone number, or send an inquiry and the station team can respond with practical next steps." />
        <div className="mt-8 grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">Phone</p>
            <Link href="tel:+919034440014" className="mt-2 block text-lg font-semibold text-white">
              +91 9034440014
            </Link>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">Address</p>
            <p className="mt-2 text-sm leading-7 text-white/76">Shiv Shambu Filling Station, Rohtak, Haryana, India</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">Timings</p>
            <p className="mt-2 text-sm leading-7 text-white/76">24/7 service</p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={buildWhatsAppUrl("Hello, I want to contact Shiv Shambu Filling Station, Rohtak.")} target="_blank" rel="noreferrer" className="rounded-full bg-indianOrange px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ff8d3c]">
              WhatsApp
            </Link>
            <Link href={buildGoogleMapsUrl("Shiv Shambu Filling Station Rohtak Haryana India")} target="_blank" rel="noreferrer" className="rounded-full border border-white/12 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/24 hover:bg-white/8">
              Google Maps
            </Link>
          </div>
          <iframe title="Shiv Shambu Filling Station map" src="https://www.google.com/maps?q=Shiv+Shambu+Filling+Station,+Rohtak,+Haryana,+India&output=embed" className="h-[320px] w-full rounded-[1.25rem] border-0" loading="lazy" />
        </div>
      </Reveal>
      <Reveal delay={0.12}>
        <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-white/52">WhatsApp inquiry only</p>
          <p className="text-sm leading-7 text-white/72">
            Send your service question on WhatsApp and it will be handled directly by the station team. This keeps the process simple and mobile-first.
          </p>
          <Link href={buildWhatsAppUrl("Hello, I want to inquire about Shiv Shambu Filling Station, Rohtak.")} target="_blank" rel="noreferrer" className="w-fit rounded-full bg-white px-5 py-3 text-sm font-semibold text-midnight transition hover:bg-indianOrange hover:text-white">
            WhatsApp Inquiry
          </Link>
        </div>
      </Reveal>
    </div>
  );
}