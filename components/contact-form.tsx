"use client";

import { FormEvent, useState } from "react";
import { apiBaseUrl } from "@/lib/utils";

type FormState = {
  status: "idle" | "loading" | "success" | "error";
  message: string;
};

export function ContactForm() {
  const [state, setState] = useState<FormState>({ status: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    setState({ status: "loading", message: "Sending inquiry..." });

    try {
      const response = await fetch(`${apiBaseUrl()}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      form.reset();
      setState({ status: "success", message: "Inquiry sent successfully. We will contact you shortly." });
    } catch {
      setState({ status: "error", message: "Unable to send right now. Please try WhatsApp or phone instead." });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" name="fullName" placeholder="Your name" required />
        <Field label="Phone Number" name="phoneNumber" placeholder="+91" required />
      </div>
      <Field label="Subject" name="subject" placeholder="General inquiry, directions, bulk diesel, etc." required />
      <Field label="Message" name="message" as="textarea" rows={5} placeholder="Tell us what you need" required />
      <button type="submit" className="rounded-full bg-indianOrange px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ff8d3c] disabled:opacity-70" disabled={state.status === "loading"}>
        {state.status === "loading" ? "Sending..." : "Send Inquiry"}
      </button>
      {state.status !== "idle" ? <p className={`text-sm ${state.status === "error" ? "text-red-300" : "text-emerald-300"}`}>{state.message}</p> : null}
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  as?: "input" | "textarea";
  rows?: number;
};

function Field({ label, name, placeholder, required, as = "input", rows }: FieldProps) {
  const baseClass = "w-full rounded-2xl border border-white/10 bg-[#0a1020] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-indianOrange/50 focus:ring-2 focus:ring-indianOrange/20";
  return (
    <label className="grid gap-2 text-sm text-white/75">
      <span>{label}</span>
      {as === "textarea" ? <textarea name={name} placeholder={placeholder} required={required} rows={rows} className={baseClass} /> : <input name={name} placeholder={placeholder} required={required} className={baseClass} />}
    </label>
  );
}