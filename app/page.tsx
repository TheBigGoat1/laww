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
      <section className="border-b border-line">
        <div className="px-6 pb-12 pt-14 md:px-12 md:pt-24">
          <p className="text-xs uppercase tracking-[0.3em] text-green">Advocates of the High Court of Kenya</p>
          <h1 className="mt-6 max-w-5xl font-serif text-5xl leading-[1.02] text-bone sm:text-6xl lg:text-7xl">{site.tagline}</h1>
          <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
            <p className="text-base leading-relaxed text-dim md:col-span-6 md:text-lg">
              I advise individuals on private agreements and personal legal matters, with transparent fees and direct
              access to me throughout.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row md:col-span-6 md:justify-end">
              <Link href="/contact" className="bg-green px-6 py-4 text-center text-sm uppercase tracking-[0.16em] text-white hover:bg-green-deep">
                Book a private consultation
              </Link>
              <Link href="/pricing" className="border border-bone/40 px-6 py-4 text-center text-sm uppercase tracking-[0.16em] text-bone hover:border-green hover:text-green">
                View pricing
              </Link>
            </div>
          </div>
        </div>
        <div className="relative h-[360px] overflow-hidden md:h-[560px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <Suspense fallback={null}><SiteImage slot="hero" alt="Advocate at his desk beside a law book and a bronze statue of Justice" className="h-full w-full object-cover object-[50%_30%]" /></Suspense>
        </div>
      </section>

      <section className="border-b border-line bg-surface px-6 py-14 md:px-12 md:py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-green">Practice areas</p>
        <ul className="mt-10 border-t border-line">
          {areas.map(([title, text], i) => (
            <li key={title} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10">
              <span aria-hidden="true" className="font-serif text-4xl text-green md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-serif text-2xl text-bone md:col-span-4">{title}</h2>
              <p className="text-sm leading-relaxed text-dim md:col-span-7">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 py-14 md:px-12 md:py-24">
        <h2 className="font-serif text-4xl text-bone md:text-5xl">How I work</h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-5 md:gap-6">
          {[
            ["Transparency", "Every charge is understood before you proceed."],
            ["Confidentiality", "Private matters stay private."],
            ["Accessibility", "You speak with me directly, not an assistant."],
            ["Independence", "Advice tailored to your circumstances."],
            ["Accountability", "Clear deliverables at every stage."],
          ].map(([t, d]) => (
            <li key={t} className="border-t-2 border-green pt-6">
              <p className="font-serif text-xl text-bone">{t}</p>
              <p className="mt-3 text-sm leading-relaxed text-dim">{d}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
