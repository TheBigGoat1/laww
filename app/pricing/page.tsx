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
      <Section tone="mist">
        <div className="hidden border-b border-oxblood pb-4 font-serif text-base text-bone md:grid md:grid-cols-[1.1fr_1.6fr_0.8fr_0.9fr] md:gap-6">
          <p>Service</p>
          <p>What is included</p>
          <p>Basis</p>
          <p>Fee (USD)</p>
        </div>
        <ul className="divide-y divide-line">
          {tiers.map((t) => (
            <li key={t.service} className="py-7 md:grid md:grid-cols-[1.1fr_1.6fr_0.8fr_0.9fr] md:items-baseline md:gap-6 md:py-6">
              <p className="font-serif text-lg text-bone">{t.service}</p>
              <p className="mt-2 text-sm leading-relaxed text-dim md:mt-0">{t.includes}</p>
              <p className="mt-2 text-sm text-bone/75 md:mt-0">
                <span className="text-dim md:hidden">Basis: </span>
                {t.basis}
              </p>
              <p className="mt-3 font-serif text-2xl text-oxblood md:mt-0 md:text-xl">{t.fee}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-dim">
          Fees are quoted in US dollars. Complex matters are quoted in advance. Oath and notarial fees follow the
          applicable regulations where they apply.
        </p>
      </Section>
    </>
  );
}
