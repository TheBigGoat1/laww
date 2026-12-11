import { Suspense } from "react";
import SiteImage from "@/components/SiteImage";
import Link from "next/link";
import { site } from "@/lib/site";

const areas = [
  ["Private Agreements", "Drafting and review of agreements between individuals, with the obligations spelled out."],
  ["Relationship Agreements", "Clear, practical documents for personal arrangements, sealed properly."],
  ["Confidentiality", "Non-disclosure terms that protect what matters to you."],
  ["Contract Negotiation", "Preparing your position and negotiating terms before you commit."],
];

export default function Home() {
  return (
    <>
      <section className="bg-forest text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/70">Private · Professional · Confidential</p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.1] md:text-6xl">{site.tagline}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              I advise individuals on private agreements and personal legal matters, with transparent fees and direct
              access to me throughout.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact" className="bg-white px-6 py-3 text-forest hover:bg-mist">
                Book a private consultation
              </Link>
              <Link href="/pricing" className="border border-white/60 px-6 py-3 text-white hover:bg-white/10">
                View pricing
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden bg-forest-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Suspense fallback={null}><SiteImage slot="hero" alt="Legal practitioner in gown at a professional event" className="h-full w-full object-cover object-center" /></Suspense>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-xs uppercase tracking-[0.3em] text-forest">Practice areas</p>
          <div className="mt-10 grid gap-px bg-forest/10 md:grid-cols-4">
            {areas.map(([title, text]) => (
              <div key={title} className="bg-white p-8">
                <h2 className="font-serif text-xl text-forest">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-5">
          <h2 className="font-serif text-3xl text-forest md:col-span-2">How I work</h2>
          <ul className="grid gap-8 md:col-span-3">
            {[
              ["Transparency", "Every charge is understood before you proceed."],
              ["Confidentiality", "Private matters stay private."],
              ["Accessibility", "You speak with me directly, not an assistant."],
              ["Independence", "Advice tailored to your circumstances."],
              ["Accountability", "Clear deliverables at every stage."],
            ].map(([t, d]) => (
              <li key={t} className="border-l-2 border-forest pl-5">
                <p className="font-serif text-lg text-forest">{t}</p>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
