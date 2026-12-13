import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = { title: "Engagement terms" };

const terms = [
  ["1. About the practitioner", `${site.name} is a Kenya-based legal practitioner. Everything described on this site operates within Kenyan law.`],
  ["2. Nature of this site", "Material here is general and is not legal advice. Reading it creates no lawyer-client relationship."],
  ["3. When we begin", "No lawyer-client relationship forms until the scope and fees are agreed in writing and any deposit is received. Messages sent by WhatsApp, the enquiry form or email before that do not create one."],
  ["4. What is covered", "Our work is limited to what the engagement letter describes; anything further needs its own written agreement."],
  ["5. Oath and notarial work", "Oath and notarial work is available only where the practitioner holds the right appointment in that jurisdiction. Where one is required and not held, the work is not taken on and any document is referred to a practitioner who holds it."],
  ["6. Charges", "Quotes are in US dollars and appear in the engagement letter before we start. A fixed fee covers only the work the letter describes; extra work is priced beforehand."],
  ["7. Privacy of information", "What you share with me stays confidential, subject to the duties that bind legal practitioners in Kenya. Hold back sensitive documents until the engagement is agreed in writing."],
  ["8. Your documents", "Documents you supply must be accurate and genuine. If an issuing body cannot verify one, we will not rely on it to move forward."],
  ["9. Outcomes", "Results turn on facts, the law and third parties' decisions, so none can be promised."],
  ["10. Ending the engagement", "Either side may end the engagement by written notice. Work completed before then remains billable under the engagement letter."],
  ["11. Applicable law", "Kenyan law governs these terms, and the Kenyan courts hear any dispute."],
  ["12. Revisions", "We may revise these terms. The version live on this site when you engage us is the one that applies."],
];

export default function Terms() {
  return (
    <>
      <PageHeader kicker="Engagement terms" title="The terms of our working relationship" intro="Read these before getting in touch. They set out what this website is for, and what it does not cover." />
      <Section>
        <div className="border-b border-line">
          {terms.map(([t, body]) => (
            <div key={t} className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-10 md:py-10">
              <h2 className="font-display text-xl text-copper md:col-span-4">{t}</h2>
              <p className="leading-relaxed text-bone/85 md:col-span-8">{body}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
