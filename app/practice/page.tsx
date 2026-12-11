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
        <div className="grid gap-px bg-forest/10 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="bg-white p-10">
              <h2 className="font-serif text-2xl text-forest">{s.title}</h2>
              <p className="mt-4 leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted">
          Services are provided within Kenyan law. Oath and notarial services are offered only where the practitioner
          holds the relevant appointment.
        </p>
      </Section>
    </>
  );
}
