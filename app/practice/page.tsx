import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "Services" };

const services = [
  {
    title: "Couples and cohabitation",
    text: "Written terms for couples who share a home or a committed relationship, covering property, money and duties.",
  },
  {
    title: "Pre-nuptial matters",
    text: "Pre-nuptial and marriage agreements, prepared with both parties' interests considered and recorded under Kenyan law.",
  },
  {
    title: "Property Agreements",
    text: "Sale, purchase, lease and transfer documents, with duties, deposits and conditions agreed before signing.",
  },
  {
    title: "Drafting and review",
    text: "Bespoke private contracts, and reviews that flag risk, vague wording and missing safeguards.",
  },
  {
    title: "Oaths & Affidavits",
    text: "Oaths and affidavits, witnessed within the scope of my current appointment.",
  },
  {
    title: "Notarial Services",
    text: "Notarial certificates and attestations, within the scope of my current appointment.",
  },
];

export default function Practice() {
  return (
    <>
      <PageHeader
        kicker="Services"
        title="Relationships, property and formal paperwork"
        intro="Each engagement is scoped in writing before work starts, so the cost and deliverables are clear from the outset."
      />
      <Section>
        <ul className="border-t border-line">
          {services.map((s, i) => (
            <li key={s.title} className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-8 md:py-12">
              <span aria-hidden="true" className="font-display text-4xl text-copper md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-2xl text-bone md:col-span-5 md:text-3xl">{s.title}</h2>
              <p className="leading-relaxed text-dim md:col-span-6">{s.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-dim">
          All services are delivered within Kenyan law. Oath and notarial work is offered only where the practitioner
          holds the relevant appointment.
        </p>
      </Section>
    </>
  );
}
