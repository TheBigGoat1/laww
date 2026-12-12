import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "Pricing" };

// Proposed USD fees. Confirm each figure before launch.
const tiers = [
  { service: "Initial consultation", includes: "Review of your situation and advice on options (45 minutes)", basis: "Per session", fee: "$160" },
  { service: "Relationship agreement", includes: "Drafting, one revision round, final signing copy", basis: "Fixed fee", fee: "From $350" },
  { service: "Marriage-related agreement", includes: "Drafting and explanation to both parties", basis: "Fixed fee", fee: "From $500" },
  { service: "Property agreement", includes: "Drafting or review of sale, purchase or lease terms", basis: "Fixed fee", fee: "From $600" },
  { service: "Contract drafting", includes: "Drafting a private contract to your instructions", basis: "Fixed fee", fee: "From $250" },
  { service: "Contract review", includes: "Written review with risks and suggested changes", basis: "Hourly", fee: "$175 per hour" },
  { service: "Oath or affidavit", includes: "Administering the oath and witnessing the signature", basis: "Per document", fee: "$100" },
  { service: "Notarial certification", includes: "Attestation of a document", basis: "Per document", fee: "$100" },
];

export default function Pricing() {
  return (
    <>
      <PageHeader
        kicker="Pricing"
        title="Transparent fees in US dollars, agreed in writing before any work begins"
        intro="You see the full cost of each service before you commit. Your fixed fee is confirmed in your engagement letter."
      />
      <Section>
        <div className="border border-forest/15 bg-white px-6 md:px-10">
          <div className="hidden border-b-2 border-forest py-5 font-serif text-base text-forest md:grid md:grid-cols-[1.1fr_1.6fr_0.8fr_0.9fr] md:gap-6">
            <p>Service</p>
            <p>What is included</p>
            <p>Basis</p>
            <p>Fee (USD)</p>
          </div>
          <ul className="divide-y divide-forest/15">
            {tiers.map((t) => (
              <li key={t.service} className="py-7 md:grid md:grid-cols-[1.1fr_1.6fr_0.8fr_0.9fr] md:items-baseline md:gap-6 md:py-6">
                <p className="font-serif text-lg text-forest md:text-base">{t.service}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted md:mt-0">{t.includes}</p>
                <p className="mt-2 text-sm text-ink/80 md:mt-0">
                  <span className="text-muted md:hidden">Basis: </span>
                  {t.basis}
                </p>
                <p className="mt-3 font-serif text-xl text-gold md:mt-0 md:text-lg">{t.fee}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-sm text-muted">
          Fees are quoted in US dollars. Complex matters are quoted in advance. Oath and notarial fees follow the
          applicable regulations where they apply.
        </p>
      </Section>
    </>
  );
}
