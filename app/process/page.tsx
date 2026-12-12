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
        <ol className="mx-auto max-w-4xl border-b border-forest/15">
          {steps.map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[4rem_1fr] gap-5 border-t border-forest/15 py-8 md:grid-cols-[8rem_1fr] md:gap-10 md:py-10">
              <span className="font-serif text-4xl leading-none text-gold md:text-5xl">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="font-serif text-xl text-forest md:text-2xl">{t}</h2>
                <p className="mt-2 leading-relaxed text-muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
