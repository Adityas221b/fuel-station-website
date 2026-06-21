import Image from "next/image";
import { Reveal } from "@/components/motion";
import { SectionTitle } from "@/components/section-title";
import { galleryFrames } from "@/lib/site-data";

export default function GalleryPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <SectionTitle eyebrow="Gallery" title="Cinematic, but grounded in real station life" description="A visual story built from actual station imagery so the experience feels authentic, active, and familiar to highway travelers." />
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-12">
        {galleryFrames.map((frame, index) => {
          const large = index === 0 || index === 3;
          const wide = index === 1 || index === 4;
          return (
            <div key={frame.caption} className={`relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/40 ${large ? "md:col-span-7 min-h-[22rem]" : wide ? "md:col-span-5 min-h-[18rem]" : "md:col-span-4 min-h-[18rem]"}`}>
              <Image src={frame.src} alt={frame.alt} fill className="object-cover object-center brightness-[0.82]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060912] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-xs uppercase tracking-[0.32em] text-white/58">{frame.caption}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}