import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "How It Works" };

const steps = [
  ["Introduction", "You review my background and the services I offer."],
  ["Private consultation", "You contact me directly to discuss your situation."],
  ["Written engagement", "We agree scope, responsibilities and the full fee schedule in writing."],
  ["Matter opened", "You receive a unique case reference and access to a secure client area."],
  ["Progress", "Documents, consultations, invoices and updates are handled openly throughout."],
  ["Completion", "Final documents are signed and sealed, and any follow-up is agreed in advance."],
];

export default function Process() {
  return (
    <>
      <PageHeader kicker="How It Works" title="From first contact to signed completion" />
      <Section>
        <ol className="grid gap-px bg-line md:grid-cols-2">
          {steps.map(([t, d], i) => (
            <li key={t} className="bg-ground p-8 md:p-10">
              <span className="font-display text-6xl leading-none text-navy">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-8 font-display text-2xl text-bone">{t}</h2>
              <p className="mt-3 leading-relaxed text-dim">{d}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
