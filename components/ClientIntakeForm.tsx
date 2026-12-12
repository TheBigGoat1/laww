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

  const field = "mt-2 w-full border border-line bg-surface px-4 py-3 text-base text-bone transition-colors duration-200 hover:border-dim focus:border-green focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="grid min-w-0 gap-6 md:grid-cols-2 [&>*]:min-w-0">
      <label className="block text-sm text-dim">
        Full name
        <input required name="name" className={field} autoComplete="name" />
      </label>
      <label className="block text-sm text-dim">
        Phone or WhatsApp number
        <input required name="phone" type="tel" className={field} autoComplete="tel" />
      </label>
      <label className="block text-sm text-dim">
        Email
        <input name="email" type="email" className={field} autoComplete="email" />
      </label>
      <label className="block text-sm text-dim">
        Type of matter
        <select required name="matter" defaultValue="" className={field}>
          <option value="" disabled>Choose one</option>
          {matters.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm text-dim md:col-span-2">
        Brief description
        <textarea required name="details" rows={5} className={field} placeholder="Briefly describe your situation. Do not send documents here." />
      </label>
      <div className="md:col-span-2 flex flex-col gap-4">
        <button type="submit" className="w-full bg-green px-8 py-3.5 text-sm uppercase tracking-[0.14em] text-white hover:bg-green-deep sm:w-fit">
          Continue on WhatsApp
        </button>
        {status === "copied" && (
          <p className="text-sm text-bone">Your details are copied. Paste them into the WhatsApp chat and send.</p>
        )}
        {status === "failed" && (
          <p className="text-sm text-bone">
            Could not copy automatically. Please write your details in the WhatsApp chat that has just opened.
          </p>
        )}
        <p className="text-xs text-dim">
          Submitting this form does not create a legal relationship. Please do not share confidential documents until we
          have agreed the engagement in writing.
        </p>
      </div>
    </form>
  );
}
