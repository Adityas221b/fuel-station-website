import { Reveal } from "@/components/motion";
import { SectionTitle } from "@/components/section-title";
import { serviceCards } from "@/lib/site-data";

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <SectionTitle eyebrow="Services" title="Modern station services, presented with calm premium clarity" description="A clean service grid that keeps attention on what the station actually does well: fuel, charging, air support, comfort, and commercial utility." />
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {serviceCards.map((service) => (
          <div key={service.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-glow">
            <p className="text-xl font-semibold text-white">{service.title}</p>
            <p className="mt-3 text-sm leading-7 text-white/68">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}