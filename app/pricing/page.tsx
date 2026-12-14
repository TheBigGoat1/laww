import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "Pricing" };

// Proposed USD fees. Confirm each figure before launch.
const tiers = [
  { service: "First consultation", includes: "45-minute session on your situation and choices", basis: "Per person", fee: "$150" },
  { service: "Couples' agreement", includes: "Drafting, one round of changes, and a clean copy for signing", basis: "Negotiable", fee: "From $350" },
  { service: "Pre-nuptial agreement", includes: "Drafted for both parties, with each side briefed", basis: "Negotiable", fee: "From $450" },
  { service: "Property agreement", includes: "Sale, purchase or lease terms, drafted or reviewed", basis: "Negotiable", fee: "From $450" },
  { service: "Contract drafting", includes: "Agreement written to your brief", basis: "Negotiable", fee: "From $250" },
  { service: "Contract review", includes: "Written review that names risks and proposes edits", basis: "Hourly", fee: "$175 per hour" },
  { service: "Oath or affidavit", includes: "Oath administered and signature witnessed", basis: "Per document", fee: "$150" },
  { service: "Notarial certificate", includes: "Certifying a document", basis: "Per document", fee: "$150" },
];

export default function Pricing() {
  return (
    <>
      <PageHeader
        kicker="Pricing"
        title="US dollar pricing, agreed in writing before work starts"
        intro="Each service's total is shown up front. Negotiable fees are agreed and set out in your engagement letter."
      />
      <Section tone="mist">
        <div className="hidden border-b border-navy pb-4 font-display text-base text-bone md:grid md:grid-cols-[1.1fr_1.6fr_0.8fr_0.9fr] md:gap-6">
          <p>Service</p>
          <p>Scope</p>
          <p>Basis</p>
          <p>Fee (USD)</p>
        </div>
        <ul className="divide-y divide-line">
          {tiers.map((t) => (
            <li key={t.service} className="py-7 md:grid md:grid-cols-[1.1fr_1.6fr_0.8fr_0.9fr] md:items-baseline md:gap-6 md:py-6">
              <p className="font-display text-lg text-bone">{t.service}</p>
              <p className="mt-2 text-sm leading-relaxed text-dim md:mt-0">{t.includes}</p>
              <p className="mt-2 text-sm text-bone/75 md:mt-0">
                <span className="text-dim md:hidden">Basis: </span>
                {t.basis}
              </p>
              <p className="mt-3 font-display text-2xl text-navy md:mt-0 md:text-xl">{t.fee}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-dim">
          Quotes are in US dollars. Every service totals no more than $600 from consultation to completion, including
          the $150 consultation charged per person. Complex matters are priced in advance. Oath and notarial fees follow the
          applicable regulations where they apply.
        </p>
      </Section>
    </>
  );
}
