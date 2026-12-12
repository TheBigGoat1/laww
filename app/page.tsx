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
      <section className="border-b border-forest/15 bg-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-14 md:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Private · Professional · Confidential</p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.12] text-forest sm:text-5xl md:mt-6 lg:text-6xl">{site.tagline}</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:mt-8 md:text-lg">
              I advise individuals on private agreements and personal legal matters, with transparent fees and direct
              access to me throughout.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link href="/contact" className="bg-forest px-6 py-3.5 text-center text-white hover:bg-forest-soft sm:py-3">
                Book a private consultation
              </Link>
              <Link href="/pricing" className="border border-forest px-6 py-3.5 text-center text-forest hover:bg-forest hover:text-white sm:py-3">
                View pricing
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5">
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 bg-gold-soft/50" />
            <div className="relative aspect-[3/4] overflow-hidden bg-forest-soft">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <Suspense fallback={null}><SiteImage slot="hero" alt="Legal practitioner in gown at a professional event" className="h-full w-full object-cover object-center" /></Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-forest/15 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Practice areas</p>
          <div className="mt-10 grid border-t-2 border-forest md:grid-cols-4">
            {areas.map(([title, text], i) => (
              <div key={title} className="border-b border-forest/15 py-8 md:border-b-0 md:border-r md:px-6 md:last:border-r-0 md:first:pl-0">
                <span aria-hidden="true" className="font-serif text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 font-serif text-xl text-forest">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-5 md:gap-12 md:py-20">
          <h2 className="font-serif text-3xl text-forest md:col-span-2">How I work</h2>
          <ul className="grid md:col-span-3">
            {[
              ["Transparency", "Every charge is understood before you proceed."],
              ["Confidentiality", "Private matters stay private."],
              ["Accessibility", "You speak with me directly, not an assistant."],
              ["Independence", "Advice tailored to your circumstances."],
              ["Accountability", "Clear deliverables at every stage."],
            ].map(([t, d]) => (
              <li key={t} className="border-t border-forest/20 py-6 first:pt-0 last:border-b last:border-forest/20">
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
