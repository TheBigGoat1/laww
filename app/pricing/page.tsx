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
  { service: "Oath or affidavit", includes: "Administering the oath and witnessing the signature", basis: "Per document", fee: "$200" },
  { service: "Notarial certification", includes: "Attestation of a document", basis: "Per document", fee: "$200" },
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
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-forest text-forest">
              <th className="py-4 font-serif text-base">Service</th>
              <th className="py-4 font-serif text-base">What is included</th>
              <th className="py-4 font-serif text-base">Basis</th>
              <th className="py-4 font-serif text-base">Fee (USD)</th>
            </tr>
          </thead>
          <tbody className="text-ink/85">
            {tiers.map((t) => (
              <tr key={t.service} className="border-b border-forest/15 align-top">
                <td className="py-4 pr-6 font-medium text-forest">{t.service}</td>
                <td className="py-4 pr-6 text-muted">{t.includes}</td>
                <td className="py-4 pr-6">{t.basis}</td>
                <td className="py-4 font-serif text-lg text-forest">{t.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-8 text-sm text-muted">
          Fees are quoted in US dollars. Complex matters are quoted in advance. Oath and notarial fees follow the
          applicable regulations where they apply.
        </p>
      </Section>
    </>
  );
}
