import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "Practice Areas" };

const services = [
  {
    title: "Relationship Agreements",
    text: "Written agreements for couples living together or in a committed relationship, setting out property, finances and responsibilities clearly.",
  },
  {
    title: "Marriage-Related Agreements",
    text: "Pre-nuptial and marriage-related agreements, drafted with care for both parties' interests and documented under Kenyan law.",
  },
  {
    title: "Property Agreements",
    text: "Sale, purchase, lease and transfer agreements, with the obligations, deposits and conditions set out before anything is signed.",
  },
  {
    title: "Contract Drafting & Review",
    text: "Drafting new private contracts and reviewing existing ones to identify risks, unclear terms and missing protections.",
  },
  {
    title: "Oaths & Affidavits",
    text: "Administering oaths and witnessing affidavits, subject to current appointment and authorisation.",
  },
  {
    title: "Notarial Services",
    text: "Notarial certification and attestation of documents, subject to current appointment and authorisation.",
  },
];

export default function Practice() {
  return (
    <>
      <PageHeader
        kicker="Practice Areas"
        title="Private contracts, relationships, property and formal documents"
        intro="Each service is scoped in writing before work begins, so you know what is included and what it costs."
      />
      <Section>
        <ul className="border-t border-line">
          {services.map((s, i) => (
            <li key={s.title} className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-8 md:py-12">
              <span aria-hidden="true" className="font-serif text-4xl text-oxblood md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-serif text-2xl text-bone md:col-span-5 md:text-3xl">{s.title}</h2>
              <p className="leading-relaxed text-dim md:col-span-6">{s.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-dim">
          Services are provided within Kenyan law. Oath and notarial services are offered only where the practitioner
          holds the relevant appointment.
        </p>
      </Section>
    </>
  );
}
