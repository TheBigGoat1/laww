import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "Credentials" };

const credentials = [
  "Bachelor of Laws (LL.B.), School of Law, Kenya, 2016",
  "Master of Laws (LL.M.), online, USC Gould School of Law, United States",
  "Admitted to practise in Kenya by the Law Society of Kenya, 2016",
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
      </Section>
    </>
  );
}
