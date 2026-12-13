import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = { title: "Credentials" };

const credentials = [
  "Bachelor of Laws (LL.B.), School of Law, Kenya, 2000",
  "Master of Laws (LL.M.), online, USC Gould School of Law, United States",
  "Enrolled to practise in Kenya through the Law Society of Kenya",
  "Practising Certificate, Law Society of Kenya: 2026, active",
  "Commissioner for Oaths, Kenya",
  "Notary Public",
  "Juris Doctor (online), Case Western Reserve University: enrolled 2024",
];

export default function Credentials() {
  return (
    <>
      <PageHeader kicker="Credentials" title="Training, admission and standing" />
      <Section>
        <ul className="mb-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4 md:mb-20">
          {[
            ["2000", "Bachelor of Laws (LL.B.), School of Law, Kenya"],
            ["LL.M.", "Master of Laws, online, USC Gould School of Law, United States"],
            ["2026", "Practising Certificate, Law Society of Kenya, active"],
            ["Notary", "Notary Public and Commissioner for Oaths, Kenya"],
          ].map(([big, label]) => (
            <li key={big} className="bg-ground p-8">
              <p className="font-display text-3xl text-navy md:text-4xl">{big}</p>
              <p className="mt-4 text-sm leading-relaxed text-dim">{label}</p>
            </li>
          ))}
        </ul>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <ul className="border-t border-line lg:col-span-7">
            {credentials.map((c, i) => (
              <li key={c} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-6 text-bone/85">
                <span aria-hidden="true" className="font-display text-lg text-navy">{String(i + 1).padStart(2, "0")}</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-5 lg:self-start">
            <figure className="mb-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/site-images/education-graduates.jpg" alt="Graduates in red academic dress at a commencement ceremony" className="aspect-[4/3] w-full object-cover object-[50%_35%]" />
              <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-dim">USC Gould School of Law, Master of Laws (online)</figcaption>
            </figure>
            <div className="border-l-2 border-navy bg-surface p-8 md:p-10">
            <p className="font-display text-2xl text-bone">Advocate of the High Court of Kenya</p>
            <p className="mt-4 text-sm text-bone/85">LSK roll number: {site.lskNumber}</p>
            <p className="mt-6 border-t border-line pt-6 text-sm leading-relaxed text-dim">
              You can confirm my standing directly with the{" "}
              <a className="text-navy underline underline-offset-4 hover:text-bone" href="https://lsk.or.ke/" target="_blank" rel="noopener noreferrer">
                Law Society of Kenya
              </a>
              . Please check before engaging me, as the Society's register is the authoritative record.
            </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
