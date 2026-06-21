"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/motion";
import { SectionTitle } from "@/components/section-title";
import { WhatsAppApplyCta } from "@/components/whatsapp-apply-cta";
import { openRoles, professionOptions } from "@/lib/site-data";

export default function CareersPage() {
  const [fullName, setFullName] = useState("Walk-in applicant");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [profession, setProfession] = useState(professionOptions[0]);
  const [experience, setExperience] = useState("");

  const buttonEnabled = useMemo(() => fullName.trim().length > 0 && profession.trim().length > 0, [fullName, profession]);

  return (
    <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
      <Reveal>
        <SectionTitle eyebrow="Careers" title="Work With Us" description="We are looking for hardworking and reliable people to join our highway service team." />
        <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-white/52">Open positions</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-white/76">
            {openRoles.map((role) => (
              <span key={role} className="rounded-full border border-white/10 px-4 py-2">
                {role}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.12}>
        <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-white/52">WhatsApp apply only</p>
          <div className="grid gap-4">
            <label className="grid gap-2 text-sm text-white/75">
              <span>Full Name</span>
              <input value={fullName} onChange={(event) => setFullName(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-[#0a1020] px-4 py-3 text-sm text-white outline-none transition focus:border-indianOrange/50 focus:ring-2 focus:ring-indianOrange/20" />
            </label>
            <label className="grid gap-2 text-sm text-white/75">
              <span>Phone Number</span>
              <input value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} placeholder="+91" className="w-full rounded-2xl border border-white/10 bg-[#0a1020] px-4 py-3 text-sm text-white outline-none transition focus:border-indianOrange/50 focus:ring-2 focus:ring-indianOrange/20" />
            </label>
            <label className="grid gap-2 text-sm text-white/75">
              <span>Profession</span>
              <select value={profession} onChange={(event) => setProfession(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-[#0a1020] px-4 py-3 text-sm text-white outline-none transition focus:border-indianOrange/50 focus:ring-2 focus:ring-indianOrange/20">
                {professionOptions.map((option) => (
                  <option key={option} value={option} className="bg-[#0a1020] text-white">
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm text-white/75">
              <span>Experience</span>
              <textarea value={experience} onChange={(event) => setExperience(event.target.value)} rows={4} className="w-full rounded-2xl border border-white/10 bg-[#0a1020] px-4 py-3 text-sm text-white outline-none transition focus:border-indianOrange/50 focus:ring-2 focus:ring-indianOrange/20" placeholder="Years of experience and relevant work details" />
            </label>
          </div>
          <WhatsAppApplyCta
            label="WhatsApp Apply"
            fullName={fullName}
            phoneNumber={phoneNumber}
            profession={profession}
            experience={experience || "Not provided"}
            className={`rounded-full px-5 py-3 text-center text-sm font-semibold transition ${buttonEnabled ? "bg-white text-midnight hover:bg-indianOrange hover:text-white" : "cursor-not-allowed bg-white/10 text-white/40"}`}
          />
          <p className="text-xs leading-6 text-white/55">
            Clicking the button opens WhatsApp immediately and stores the application in CSV for later review.
          </p>
        </div>
      </Reveal>
    </div>
  );
}