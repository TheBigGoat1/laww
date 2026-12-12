import { Suspense } from "react";
import SiteImage from "@/components/SiteImage";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = { title: "About" };

const credentials = [
  "Bachelor of Laws (LL.B.), School of Law, Kenya, 2000",
  "Master of Laws (LL.M.), online, USC Gould School of Law, United States",
  "Admitted to practise in Kenya by the Law Society of Kenya",
  "Practising Certificate, Law Society of Kenya: 2026, active",
  "Commissioner for Oaths, Kenya",
  "Notary Public",
  "Juris Doctor (online), Case Western Reserve University: enrolled 2024",
];

export default function About() {
  return (
    <>
      <PageHeader
        kicker="About"
        title={site.name}
        intro="Transparency, mutual respect, confidentiality and practical solutions. This is the foundation of every engagement."
      />
      <Section>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm lg:sticky lg:top-32 lg:max-w-none">
              <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 bg-gold-soft/50" />
              <div className="relative aspect-[3/4] overflow-hidden bg-mist">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <Suspense fallback={null}><SiteImage slot="portrait" alt={`${site.name} in gown`} className="h-full w-full object-cover object-center" /></Suspense>
              </div>
            </div>
          </div>
          <div className="space-y-12 leading-relaxed text-ink/85 lg:col-span-7">
            <div>
              <h2 className="border-b border-forest/15 pb-3 font-serif text-2xl text-forest">Background</h2>
              <p className="mt-5">
                I am Alibhai Shamsudin, a lawyer practising in Kenya, with a Kenyan law degree and a current Practising Certificate. I
                advise individuals on private contracts, relationship agreements, property matters, oaths and notarial
                work, with clear explanations at every step.
              </p>
              <p className="mt-4">
                Clients who speak Arabic, English or Swahili can discuss their matter in the language they are most
                comfortable with. I am also a lawyer with Lawyers4Arabs, which connects Arabic-speaking lawyers with
                clients across the region.
              </p>
            </div>
            <div>
              <h2 className="border-b border-forest/15 pb-3 font-serif text-2xl text-forest">Qualifications and appointments</h2>
              <ul className="mt-5 divide-y divide-forest/10">
                {credentials.map((c) => (
                  <li key={c} className="py-3">{c}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-12 sm:grid-cols-2">
              <div>
                <h2 className="border-b border-forest/15 pb-3 font-serif text-2xl text-forest">Affiliation</h2>
                <p className="mt-5">
                  <a className="text-forest underline underline-offset-4" href={site.affiliation.href} target="_blank" rel="noopener noreferrer">
                    {site.affiliation.label}
                  </a>
                </p>
              </div>
              <div>
                <h2 className="border-b border-forest/15 pb-3 font-serif text-2xl text-forest">Where I work</h2>
                <p className="mt-5">{site.location}</p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
