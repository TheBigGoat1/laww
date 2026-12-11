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
        <ol className="grid gap-x-16 gap-y-12 md:grid-cols-2">
          {steps.map(([t, d], i) => (
            <li key={t} className="flex gap-6">
              <span className="font-serif text-4xl text-forest/40">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="font-serif text-xl text-forest">{t}</h2>
                <p className="mt-2 text-muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
