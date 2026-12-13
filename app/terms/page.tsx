import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = { title: "Terms of Engagement" };

const terms = [
  ["1. Who we are", `${site.name} is a legal practitioner in Kenya. The services described here are provided within Kenyan law.`],
  ["2. General information only", "Content on this website is general information, not legal advice. Reading it does not create a lawyer-client relationship."],
  ["3. When the engagement starts", "A lawyer-client relationship starts only once the scope of work and fees are agreed in writing and any required deposit is received. Messages sent via WhatsApp, the enquiry form or email before then do not create one."],
  ["4. Scope of services", "Services are confined to the matters in the written engagement letter. Anything beyond that needs a further written agreement."],
  ["5. Oaths and notarial services", "Oath and notarial services are offered only where the practitioner holds the relevant appointment for that jurisdiction. Where an appointment is required but not held, the service is not offered, and any document will be referred to a practitioner who holds it."],
  ["6. Fees and payment", "Fees are quoted in US dollars and stated in the engagement letter before work begins. Fixed fees cover only the work described in that letter, and additional work is quoted in advance."],
  ["7. Confidentiality", "Information you share is kept confidential, subject to the duties that apply to legal practitioners in Kenya. Please hold sensitive documents back until the engagement is agreed in writing."],
  ["8. Documents you provide", "You are responsible for the accuracy and authenticity of the documents you provide. If a document cannot be verified with the issuing body, work will not proceed on the strength of it."],
  ["9. No guarantee of outcome", "Outcomes depend on the facts, the law and the decisions of third parties, so no result can be guaranteed."],
  ["10. Termination", "Either party can end the engagement in writing. Fees for work completed up to that point remain payable under the engagement letter."],
  ["11. Governing law", "These terms are governed by Kenyan law, and disputes fall under the jurisdiction of the Kenyan courts."],
  ["12. Changes", "These terms may be updated. The version in force is the one published on this website when the engagement is agreed."],
];

export default function Terms() {
  return (
    <>
      <PageHeader kicker="Terms of Engagement" title="The terms of our working relationship" intro="Please read these terms before contacting me. They explain what this website is for and what it does and does not cover." />
      <Section>
        <div className="border-b border-line">
          {terms.map(([t, body]) => (
            <div key={t} className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-10 md:py-10">
              <h2 className="font-display text-xl text-navy md:col-span-4">{t}</h2>
              <p className="leading-relaxed text-bone/85 md:col-span-8">{body}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
