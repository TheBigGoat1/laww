import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = { title: "Credentials" };

const credentials = [
  "Bachelor of Laws (LL.B.), School of Law, Kenya, 2000",
  "Master of Laws (LL.M.), online, USC Gould School of Law, United States",
  "Admitted to practise in Kenya by the Law Society of Kenya",
  "Practising Certificate, Law Society of Kenya: 2026, active",
  "Commissioner for Oaths, Kenya",
  "Notary Public",
  "Juris Doctor (online), Case Western Reserve University: enrolled 2024",
];

export default function Credentials() {
  return (
    <>
      <PageHeader kicker="Credentials" title="Education, admission and appointments" />
      <Section>
        <ul className="mb-14 grid gap-px bg-forest/10 sm:grid-cols-2 lg:grid-cols-4 md:mb-20">
          {[
            ["2000", "Bachelor of Laws (LL.B.), School of Law, Kenya"],
            ["LL.M.", "Master of Laws, online, USC Gould School of Law, United States"],
            ["2026", "Practising Certificate, Law Society of Kenya, active"],
            ["Notary", "Notary Public and Commissioner for Oaths, Kenya"],
          ].map(([big, label]) => (
            <li key={big} className="bg-white p-8">
              <p className="font-serif text-3xl text-forest md:text-4xl">{big}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{label}</p>
            </li>
          ))}
        </ul>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <ul className="border-t border-line lg:col-span-7">
            {credentials.map((c, i) => (
              <li key={c} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-6 text-bone/85">
                <span aria-hidden="true" className="font-serif text-lg text-green">{String(i + 1).padStart(2, "0")}</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <div className="border-l-2 border-green bg-surface p-8 md:p-10 lg:col-span-5 lg:self-start">
            <p className="font-serif text-2xl text-bone">Advocate of the High Court of Kenya</p>
            <p className="mt-4 text-sm text-bone/85">Law Society of Kenya roll number: {site.lskNumber}</p>
            <p className="mt-6 border-t border-line pt-6 text-sm leading-relaxed text-dim">
              You can verify my standing directly with the{" "}
              <a className="text-green underline underline-offset-4 hover:text-bone" href="https://lsk.or.ke/" target="_blank" rel="noopener noreferrer">
                Law Society of Kenya
              </a>
              . Please check before engaging me, as the Society's register is the authoritative record.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
