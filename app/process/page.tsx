import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "Our process" };

const steps = [
  ["Introduction", "Start by looking over my background and what I provide."],
  ["Initial talk", "Reach out to me personally to talk through your circumstances."],
  ["Written engagement", "Scope, duties and every fee are put in writing and signed off."],
  ["Matter opened", "A case number is issued and you gain entry to a protected portal."],
  ["Progress", "Papers, calls, bills and status notes stay transparent at every step."],
  ["Completion", "Final papers are executed and sealed; any later work is agreed beforehand."],
];

export default function Process() {
  return (
    <>
      <PageHeader kicker="Our process" title="From first contact to signed completion" />
      <Section>
        <ol className="grid gap-px bg-line md:grid-cols-2">
          {steps.map(([t, d], i) => (
            <li key={t} className="bg-ground p-8 md:p-10">
              <span className="font-display text-6xl leading-none text-copper">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-8 font-display text-2xl text-bone">{t}</h2>
              <p className="mt-3 leading-relaxed text-dim">{d}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
