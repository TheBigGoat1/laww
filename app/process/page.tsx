import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "How It Works" };

const steps = [
  ["Introduction", "You review my background and the services offered."],
  ["Private consultation", "You contact me directly to discuss your circumstances."],
  ["Formal engagement", "We agree the scope, responsibilities and full fee schedule in writing."],
  ["Case registration", "You receive a unique case reference and a secure client area."],
  ["Delivery", "Documents, consultations, invoices and progress updates are managed openly."],
  ["Completion", "Final documents are signed and sealed, with any follow-up agreed in advance."],
];

export default function Process() {
  return (
    <>
      <PageHeader kicker="How It Works" title="A clear process from first contact to completion" />
      <Section>
        <ol className="grid gap-px bg-line md:grid-cols-2">
          {steps.map(([t, d], i) => (
            <li key={t} className="bg-ground p-8 md:p-10">
              <span className="font-serif text-6xl leading-none text-oxblood">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-8 font-serif text-2xl text-bone">{t}</h2>
              <p className="mt-3 leading-relaxed text-dim">{d}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
