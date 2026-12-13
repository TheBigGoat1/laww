import { Suspense } from "react";
import SiteImage from "@/components/SiteImage";
import Link from "next/link";
import { site } from "@/lib/site";

const areas = [
  ["Private Agreements", "Written agreements between individuals, with every obligation spelled out in plain language."],
  ["Couples and cohabitation", "Documents for personal arrangements that are practical and clear."],
  ["Confidentiality", "Confidentiality terms that keep what matters to you protected."],
  ["Negotiation support", "Getting your position right and shaping terms before you sign."],
];

export default function Home() {
  return (
    <>
      <section className="grid border-b border-line lg:grid-cols-12">
        <div className="flex flex-col justify-center px-6 pb-12 pt-14 md:px-12 md:pt-24 lg:col-span-6 lg:py-10 lg:pl-12 lg:pr-12 2xl:py-10 [@media(max-height:960px)]:py-6">
          <p className="text-xs uppercase tracking-[0.3em] text-navy">Advocates of the High Court of Kenya</p>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] text-bone sm:text-6xl lg:text-4xl xl:text-5xl 2xl:text-6xl">{site.tagline}</h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-dim md:text-lg">
            I advise individuals on private agreements and personal legal matters, with fees stated upfront and direct
            access to me throughout.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="whitespace-nowrap bg-navy px-6 py-4 text-center text-sm uppercase tracking-[0.16em] text-white hover:bg-navy-deep">
              Consultation
            </Link>
            <Link href="/pricing" className="whitespace-nowrap border border-bone/40 px-6 py-4 text-center text-sm uppercase tracking-[0.16em] text-bone hover:border-navy hover:text-navy">
              See fees
            </Link>
          </div>
        </div>
        <div className="relative h-[360px] overflow-hidden md:h-[520px] lg:col-span-6 lg:h-auto lg:min-h-[640px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <Suspense fallback={null}><SiteImage slot="hero" alt="Advocate at his desk beside a law book and a bronze statue of Justice" className="h-full w-full object-cover object-[50%_30%]" /></Suspense>
        </div>
      </section>

      <section className="border-b border-line bg-surface px-6 py-14 md:px-12 md:py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-navy">What I handle</p>
        <ul className="mt-10 border-t border-line">
          {areas.map(([title, text], i) => (
            <li key={title} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10">
              <span aria-hidden="true" className="font-display text-4xl text-navy md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-2xl text-bone md:col-span-4">{title}</h2>
              <p className="text-sm leading-relaxed text-dim md:col-span-7">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 py-14 md:px-12 md:py-24">
        <h2 className="font-display text-4xl text-bone md:text-5xl">My principles</h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-5 md:gap-6">
          {[
            ["Clear fees", "No surprises: every charge is set out before work starts."],
            ["Discretion", "Your affairs stay between us."],
            ["Direct access", "You deal with me personally, not an intermediary."],
            ["Tailored advice", "Recommendations fitted to your circumstances."],
            ["Defined deliverables", "Each stage ends with a clear outcome you can review."],
          ].map(([t, d]) => (
            <li key={t} className="border-t-2 border-navy pt-6">
              <p className="font-display text-xl text-bone">{t}</p>
              <p className="mt-3 text-sm leading-relaxed text-dim">{d}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
