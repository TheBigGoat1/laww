import { Suspense } from "react";
import SiteImage from "@/components/SiteImage";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = { title: "About" };

const credentials = [
  "Bachelor of Laws (LL.B.), School of Law, Kenya, 2000",
  "Master of Laws (LL.M.), online, USC Gould School of Law, United States",
  "Enrolled to practise in Kenya through the Law Society of Kenya",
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
        intro="Candour, courtesy, privacy and workable answers guide every matter."
      />
      <Section>
        <div className="mb-14 overflow-hidden md:mb-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/site-images/about-courtroom.png" alt="Advocates in robes and wigs seated in a courtroom" className="block aspect-[16/9] h-auto w-full object-cover" />
        </div>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface lg:sticky lg:top-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <Suspense fallback={null}><SiteImage slot="portrait" alt={`${site.name} in gown`} className="h-full w-full object-cover object-center" /></Suspense>
            </div>
          </div>
          <div className="space-y-14 leading-relaxed text-bone/85 lg:col-span-7">
            <div>
              <h2 className="font-display text-3xl text-bone">Profile</h2>
              <p className="mt-5">
                My name is Alibhai Shamsudin. I practise law in Kenya on a current Practising Certificate, and I work with
                individuals on private contracts, couples' arrangements, property paperwork, oaths and notarial
                certificates, always explaining each step in plain terms.
              </p>
              <p className="mt-4">
                You may raise your matter in Arabic, English or Swahili, whichever you find easiest. I am also a
                lawyer with Lawyers4Arabs, a network linking Arabic-speaking lawyers with clients across the region.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl text-bone">Training and appointments</h2>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {credentials.map((c) => (
                  <li key={c} className="py-4 text-sm">{c}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-12 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl text-bone">Affiliation</h2>
                <p className="mt-5">
                  <a className="text-copper underline underline-offset-4 hover:text-bone" href={site.affiliation.href} target="_blank" rel="noopener noreferrer">
                    {site.affiliation.label}
                  </a>
                </p>
              </div>
              <div>
                <h2 className="font-display text-3xl text-bone">Practice base</h2>
                <p className="mt-5">{site.location}</p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
