import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "Practice Areas" };

const services = [
  {
    title: "Relationship Agreements",
    text: "Clear written terms for couples who live together or are in a committed relationship, covering property, finances and responsibilities.",
  },
  {
    title: "Marriage-Related Agreements",
    text: "Pre-nuptial and marriage-related agreements, drafted with both parties' interests in view and documented under Kenyan law.",
  },
  {
    title: "Property Agreements",
    text: "Sale, purchase, lease and transfer agreements, with obligations, deposits and conditions settled before anything is signed.",
  },
  {
    title: "Contract Drafting & Review",
    text: "New private contracts drafted, and existing ones reviewed for risks, unclear wording and gaps in protection.",
  },
  {
    title: "Oaths & Affidavits",
    text: "Administering oaths and witnessing affidavits, where my current appointment and authorisation allow.",
  },
  {
    title: "Notarial Services",
    text: "Notarial certification and attestation of documents, where my current appointment and authorisation allow.",
  },
];

export default function Practice() {
  return (
    <>
      <PageHeader
        kicker="Practice Areas"
        title="Agreements, relationships, property and formal documents"
        intro="Each engagement is scoped in writing before work starts, so the cost and deliverables are clear from the outset."
      />
      <Section>
        <ul className="border-t border-line">
          {services.map((s, i) => (
            <li key={s.title} className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-8 md:py-12">
              <span aria-hidden="true" className="font-display text-4xl text-navy md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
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
