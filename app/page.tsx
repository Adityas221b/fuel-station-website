import Image from "next/image";
import Link from "next/link";
import { FuelPriceCard } from "@/components/fuel-price-card";
import { Reveal } from "@/components/motion";
import { SectionTitle } from "@/components/section-title";
import { WhatsAppOrderCta } from "@/components/whatsapp-order-cta";
import { amenities, deliveryRules, dieselHighlights, fuelServices, heroStats, reviews, whyChooseUs } from "@/lib/site-data";
import { buildGoogleMapsUrl, buildWhatsAppUrl } from "@/lib/utils";

export default function HomePage() {
  return (
    <div className="section-shell">
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
          <Reveal className="flex flex-col justify-center">
            <p className="mb-5 inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/70">
              Indian Oil highway stop · Rohtak, Haryana
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl lg:text-[4.8rem] md:leading-[0.95]">Trusted Fuel & Highway Services in Rohtak</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              Premium Indian Oil fuel station offering diesel supply, EV charging, complimentary nitrogen air, clean washrooms, and modern traveler amenities.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={buildGoogleMapsUrl("Shiv Shambu Filling Station Rohtak Haryana India")} target="_blank" rel="noreferrer" className="rounded-full bg-indianOrange px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff8d3c]">
                Get Directions
              </Link>
              <Link href={buildWhatsAppUrl("Hello, I want to contact Shiv Shambu Filling Station, Rohtak.")} target="_blank" rel="noreferrer" className="rounded-full border border-white/12 px-6 py-3 text-sm font-semibold text-white/90 transition hover:border-white/24 hover:bg-white/6">
                Contact Us
              </Link>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="glass-panel rounded-3xl p-4 shadow-glow">
                  <p className="text-xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="grid gap-4 sm:grid-cols-12">
              <div className="relative min-h-[470px] overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/40 sm:col-span-8">
                <Image src="/assets/station-front.jpg" alt="Shiv Shambu Filling Station frontage" fill priority sizes="(max-width: 1024px) 100vw, 56vw" className="object-cover object-center brightness-[0.72]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060912] via-[#060912]/30 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,122,24,0.28),transparent_34%),linear-gradient(180deg,rgba(6,9,18,0.05),rgba(6,9,18,0.8))]" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs uppercase tracking-[0.34em] text-white/55">Active service stop</p>
                  <p className="mt-2 max-w-md text-2xl font-semibold text-white">A grounded Indian highway station, built for real traffic and real travelers.</p>
                </div>
              </div>
              <div className="grid gap-4 sm:col-span-4">
                <div className="relative min-h-[200px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/40">
                  <Image src="/assets/hero-forecourt.jpg" alt="Commercial fueling activity" fill sizes="(max-width: 1024px) 100vw, 22vw" className="object-cover object-center brightness-[0.78]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060912] via-transparent to-transparent" />
                </div>
                <div className="relative min-h-[200px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/40">
                  <Image src="/assets/nitrogen-station.jpg" alt="Nitrogen and air support" fill sizes="(max-width: 1024px) 100vw, 22vw" className="object-cover object-center brightness-[0.82]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060912] via-transparent to-transparent" />
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { src: "/assets/station-front.jpg", alt: "Station frontage" },
                { src: "/assets/hero-forecourt.jpg", alt: "Fueling forecourt" },
                { src: "/assets/waiting-area.jpg", alt: "Waiting area" },
                { src: "/assets/ev-charger.jpg", alt: "EV charging" }
              ].map((item) => (
                <div key={item.alt} className="relative min-h-[120px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5">
                  <Image src={item.src} alt={item.alt} fill sizes="(max-width: 1280px) 100vw, 18vw" className="object-cover object-center brightness-[0.82]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060912] via-transparent to-transparent" />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,122,24,0.14),rgba(10,15,26,0.96))] p-7 shadow-2xl shadow-black/35 lg:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-indianOrange/90">Delivery order</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl">Orders of 800 liters or more can be delivered within 40 km of Rohtak.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/72">
                For petrol or diesel delivery requests, tap the button below and a WhatsApp message will open immediately. The order is also saved to CSV for later review.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {deliveryRules.map((rule) => (
                  <div key={rule} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/78">
                    {rule}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-[#0c1222] p-5">
              <div className="grid gap-3 text-sm text-white/75 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">Minimum order: 800 liters</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">Delivery radius: 40 km</div>
              </div>
              <WhatsAppOrderCta
                label="Get Service Now"
                name="Walk-in customer"
                phoneNumber=""
                fuelType="petrol"
                quantity="800 liters or more"
                deliveryLocation="Rohtak and nearby 40 km range"
                className="rounded-full bg-indianOrange px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#ff8d3c]"
              />
              <div className="relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/5">
                <Image src="/assets/waiting-area.jpg" alt="Driver waiting area" width={960} height={420} className="h-44 w-full object-cover object-center brightness-[0.75]" />
              </div>
              <p className="text-xs leading-6 text-white/50">
                This opens WhatsApp right away. Fill in the details there and the request will also be logged to CSV.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-[420px] overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/40">
            <Image src="/assets/hero-forecourt.jpg" alt="Indian Oil forecourt with real station activity" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover object-center brightness-[0.78]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060912] via-[#060912]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.34em] text-white/55">Forecourt experience</p>
              <h2 className="mt-2 max-w-xl text-2xl font-semibold text-white md:text-4xl">Built for trucks, bikes, and drivers who want a clean, active highway stop.</h2>
            </div>
          </div>
          <div className="grid gap-4">
            {[
              { src: "/assets/waiting-area.jpg", title: "Waiting area", copy: "Comfortable pause space for drivers and riders." },
              { src: "/assets/ev-charger.jpg", title: "EV charging", copy: "A practical modern stop for electric travel." },
              { src: "/assets/nitrogen-station.jpg", title: "Nitrogen air", copy: "Quick tyre support for real road use." }
            ].map((item) => (
              <div key={item.title} className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 shadow-glow">
                <div className="grid grid-cols-[130px_1fr] gap-4 p-4">
                  <div className="relative h-[110px] overflow-hidden rounded-[1.1rem]">
                    <Image src={item.src} alt={item.title} fill sizes="130px" className="object-cover object-center" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-lg font-semibold text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-white/65">{item.copy}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <SectionTitle eyebrow="Daily fuel prices" title="Live petrol and diesel rates for Rohtak" description="Rates are pulled from a public Rohtak fuel-price source, refreshed daily, and shown here with the station’s local context.">
            <div className="mt-8 max-w-xl rounded-[2rem] border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/68">
              This section uses a backend API so the prices can refresh daily without changing the website content manually.
            </div>
          </SectionTitle>
          <FuelPriceCard />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Fuel services" title="Everything drivers expect from a serious highway stop" description="Built for local vehicles, long-haul trucks, and travelers who want a clean, trusted refuel point on the road." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {fuelServices.map((service) => (
            <div key={service.title} className="glass-panel rounded-[1.75rem] p-6 shadow-glow">
              <p className="text-lg font-semibold text-white">{service.title}</p>
              <p className="mt-3 text-sm leading-7 text-white/65">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/8 bg-black/12">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <SectionTitle eyebrow="Diesel supply" title="Bulk diesel support with a commercial mindset" description="One of the top diesel-selling stations in Rohtak, with practical bulk supply support around the city and nearby routes.">
            <div className="mt-8 grid gap-3">
              {dieselHighlights.map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/75">
                  {item}
                </div>
              ))}
            </div>
          </SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 text-sm text-white/80">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Amenities" title="Practical amenities that make a long stop feel easy" description="A complete fuel stop for real travel routines: air, charging, washrooms, waiting space, and access that works for larger vehicles too." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((amenity) => (
            <div key={amenity} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 text-sm text-white/78 shadow-glow">
              {amenity}
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/8 bg-black/12">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/40">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="relative min-h-64 overflow-hidden rounded-[1.5rem]"><Image src="/assets/hero-forecourt.jpg" alt="Trucks fueling at the station" fill sizes="(max-width: 1024px) 100vw, 22vw" className="object-cover object-center" /></div>
              <div className="relative min-h-64 overflow-hidden rounded-[1.5rem]"><Image src="/assets/waiting-area.jpg" alt="Waiting area beside the station" fill sizes="(max-width: 1024px) 100vw, 22vw" className="object-cover object-center" /></div>
              <div className="relative min-h-64 overflow-hidden rounded-[1.5rem]"><Image src="/assets/ev-charger.jpg" alt="Electric charging point" fill sizes="(max-width: 1024px) 100vw, 22vw" className="object-cover object-center" /></div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/70">
              <span className="rounded-full border border-white/10 px-3 py-1">Trucks</span>
              <span className="rounded-full border border-white/10 px-3 py-1">Motorcycles</span>
              <span className="rounded-full border border-white/10 px-3 py-1">EV charging</span>
              <span className="rounded-full border border-white/10 px-3 py-1">Night lighting</span>
            </div>
          </div>
          <SectionTitle eyebrow="Experience" title="A cinematic stop that still feels real" description="The atmosphere is active, busy, and straightforward: trucks moving in, riders stopping briefly, customers refuelling, and a station that looks alive after dark." />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Reviews" title="What highway users notice first" />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.name} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-glow">
              <p className="text-sm leading-7 text-white/76">“{review.quote}”</p>
              <p className="mt-5 text-sm font-semibold text-white">{review.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.25rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,122,24,0.18),rgba(23,78,166,0.16),rgba(255,255,255,0.04))] p-8 shadow-2xl shadow-black/40 md:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/58">Contact CTA</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">Plan the stop before you hit the road.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/72">
                Call, message, or open Google Maps for quick directions to Shiv Shambu Filling Station in Rohtak.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={buildWhatsAppUrl("Hello, I want to enquire about Shiv Shambu Filling Station, Rohtak.")} target="_blank" rel="noreferrer" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-midnight transition hover:bg-indianOrange hover:text-white">
                WhatsApp
              </Link>
              <Link href={buildGoogleMapsUrl("Shiv Shambu Filling Station Rohtak Haryana India")} target="_blank" rel="noreferrer" className="rounded-full border border-white/12 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/24 hover:bg-white/8">
                Google Maps
              </Link>
              <Link href="tel:+919034440014" className="rounded-full border border-white/12 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/24 hover:bg-white/8">
                Call +91 9034440014
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}