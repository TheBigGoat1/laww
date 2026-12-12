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
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <ul className="border-t-2 border-forest lg:col-span-7">
            {credentials.map((c, i) => (
              <li key={c} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-forest/15 py-5 text-ink/85">
                <span aria-hidden="true" className="font-serif text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <div className="bg-forest p-8 text-white md:p-10 lg:col-span-5 lg:self-start">
            <p className="font-serif text-xl text-white">Advocate of the High Court of Kenya</p>
            <p className="mt-3 text-sm text-white/85">Law Society of Kenya roll number: {site.lskNumber}</p>
            <p className="mt-6 border-t border-white/15 pt-6 text-sm leading-relaxed text-white/75">
              You can verify my standing directly with the{" "}
              <a className="text-white underline underline-offset-4" href="https://lsk.or.ke/" target="_blank" rel="noopener noreferrer">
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
