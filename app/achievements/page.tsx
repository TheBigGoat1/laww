import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = { title: "Credentials" };

const credentials = [
  "Bachelor of Laws (LL.B.), School of Law, Kenya, 2000",
  "Master of Laws (LL.M.), online, USC Gould School of Law, United States",
  "Admitted to practise in Kenya by the Law Society of Kenya, 2000",
  "Practising Certificate, Law Society of Kenya: current",
  "Commissioner for Oaths, Kenya",
  "Notary Public",
  "Juris Doctor (online), Case Western Reserve University: enrolled 2024",
];

export default function Credentials() {
  return (
    <>
      <PageHeader kicker="Credentials" title="Education, admission and appointments" />
      <Section>
        <ul className="divide-y divide-forest/15">
          {credentials.map((c) => (
            <li key={c} className="py-5 text-ink/85">{c}</li>
          ))}
        </ul>
        <div className="mt-12 border-l-2 border-forest bg-mist p-6 md:p-8">
          <p className="font-serif text-xl text-forest">Advocate of the High Court of Kenya</p>
          <p className="mt-2 text-sm text-ink/85">Law Society of Kenya roll number: {site.lskNumber}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            You can verify my standing directly with the{" "}
            <a className="text-forest underline underline-offset-4" href="https://lsk.or.ke/" target="_blank" rel="noopener noreferrer">
              Law Society of Kenya
            </a>
            . Please check before engaging me, as the Society's register is the authoritative record.
          </p>
        </div>
      </Section>
    </>
  );
}
