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
      <section className="border-b border-line">
        <div className="px-6 pb-12 pt-14 md:px-12 md:pt-24">
          <p className="text-xs uppercase tracking-[0.3em] text-navy">Advocates of the High Court of Kenya</p>
          <h1 className="mt-6 max-w-5xl font-display text-5xl leading-[1.02] text-bone sm:text-6xl lg:text-7xl">{site.tagline}</h1>
          <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
            <p className="text-base leading-relaxed text-dim md:col-span-6 md:text-lg">
              I advise individuals on private agreements and personal legal matters, with fees stated upfront and direct
              access to me throughout.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row md:col-span-6 md:justify-end">
              <Link href="/contact" className="whitespace-nowrap bg-navy px-6 py-4 text-center text-sm uppercase tracking-[0.16em] text-white hover:bg-navy-deep">
                Arrange a consultation
              </Link>
              <Link href="/pricing" className="whitespace-nowrap border border-bone/40 px-6 py-4 text-center text-sm uppercase tracking-[0.16em] text-bone hover:border-navy hover:text-navy">
                See fees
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
