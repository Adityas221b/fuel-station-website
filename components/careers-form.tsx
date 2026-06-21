"use client";

import { FormEvent, useState } from "react";
import { apiBaseUrl, buildWhatsAppUrl } from "@/lib/utils";

type FormState = {
  status: "idle" | "loading" | "success" | "error";
  message: string;
};

export function CareersForm() {
  const [state, setState] = useState<FormState>({ status: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    setState({ status: "loading", message: "Submitting application..." });

    try {
      const response = await fetch(`${apiBaseUrl()}/api/careers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      form.reset();
      setState({ status: "success", message: "Application sent successfully. Management can contact you soon." });
    } catch {
      setState({ status: "error", message: "Unable to send right now. Please use WhatsApp apply instead." });
    }
  }

  return (
    <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
      <a href={buildWhatsAppUrl("Hello, I want to apply for a job at Shiv Shambu Filling Station, Rohtak.")} target="_blank" rel="noreferrer" className="w-fit rounded-full border border-white/12 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/24 hover:bg-white/8">
        WhatsApp Apply
      </a>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name" name="fullName" required placeholder="Your name" />
          <Field label="Phone Number" name="phoneNumber" required placeholder="+91" />
          <Field label="City/Village" name="location" required placeholder="Your location" />
          <Field label="Experience" name="experience" required placeholder="Years or relevant work" />
        </div>
        <Field label="Preferred Role" name="preferredRole" required placeholder="Fuel attendant, night support, etc." />
        <button type="submit" className="rounded-full bg-indianOrange px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ff8d3c] disabled:opacity-70" disabled={state.status === "loading"}>
          {state.status === "loading" ? "Submitting..." : "Submit Application"}
        </button>
        {state.status !== "idle" ? <p className={`text-sm ${state.status === "error" ? "text-red-300" : "text-emerald-300"}`}>{state.message}</p> : null}
      </form>
    </div>
  );
}

type FieldProps = {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
};

function Field({ label, name, placeholder, required }: FieldProps) {
  const inputClass = "w-full rounded-2xl border border-white/10 bg-[#0a1020] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-indianOrange/50 focus:ring-2 focus:ring-indianOrange/20";
  return (
    <label className="grid gap-2 text-sm text-white/75">
      <span>{label}</span>
      <input name={name} placeholder={placeholder} required={required} className={inputClass} />
    </label>
  );
}