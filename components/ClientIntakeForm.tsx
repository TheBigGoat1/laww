"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const matters = [
  "Relationship agreement",
  "Marriage-related agreement",
  "Property agreement",
  "Contract drafting or review",
  "Oath or affidavit",
  "Notarial certification",
  "Other",
];

export default function ClientIntakeForm() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const message = [
      "New enquiry from the website",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email")}`,
      `Matter: ${form.get("matter")}`,
      `Details: ${form.get("details")}`,
    ].join("\n");

    // The details are copied to the clipboard rather than placed in the WhatsApp link.
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.open(site.whatsappLink, "_blank", "noopener,noreferrer");
  }

  const field = "mt-2 w-full border border-forest/25 bg-white px-4 py-3 text-base text-ink transition-colors duration-200 hover:border-forest hover:bg-mist/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20";

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
      <label className="block text-sm text-forest">
        Full name
        <input required name="name" className={field} autoComplete="name" />
      </label>
      <label className="block text-sm text-forest">
        Phone or WhatsApp number
        <input required name="phone" type="tel" className={field} autoComplete="tel" />
      </label>
      <label className="block text-sm text-forest">
        Email
        <input name="email" type="email" className={field} autoComplete="email" />
      </label>
      <label className="block text-sm text-forest">
        Type of matter
        <select required name="matter" defaultValue="" className={field}>
          <option value="" disabled>Choose one</option>
          {matters.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm text-forest md:col-span-2">
        Brief description
        <textarea required name="details" rows={5} className={field} placeholder="Briefly describe your situation. Do not send documents here." />
      </label>
      <div className="md:col-span-2 flex flex-col gap-4">
        <button type="submit" className="w-full bg-forest px-8 py-3.5 text-white hover:bg-forest-soft sm:w-fit">
          Continue on WhatsApp
        </button>
        {status === "copied" && (
          <p className="text-sm text-forest">Your details are copied. Paste them into the WhatsApp chat and send.</p>
        )}
        {status === "failed" && (
          <p className="text-sm text-forest">
            Could not copy automatically. Please write your details in the WhatsApp chat that has just opened.
          </p>
        )}
        <p className="text-xs text-muted">
          Submitting this form does not create a legal relationship. Please do not share confidential documents until we
          have agreed the engagement in writing.
        </p>
      </div>
    </form>
  );
}
