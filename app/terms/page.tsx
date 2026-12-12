import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = { title: "Terms of Engagement" };

const terms = [
  ["1. Who we are", `${site.name} is a legal practitioner practising in Kenya. The services described on this website are offered within Kenyan law.`],
  ["2. General information only", "Information on this website is general and is not legal advice. Reading it does not create a lawyer-client relationship."],
  ["3. When the engagement starts", "A lawyer-client relationship begins only when the scope of work and fees have been agreed in writing and any required deposit has been received. Messages sent through WhatsApp, the enquiry form or email before then do not create one."],
  ["4. Scope of services", "Services are limited to the matters set out in the written engagement letter. Work outside that scope requires a further written agreement."],
  ["5. Oaths and notarial services", "Oath and notarial services are offered only where the practitioner holds the relevant appointment for that jurisdiction. Where an appointment is required and not held, the service will not be offered, and any document prepared will be referred to a practitioner who holds it."],
  ["6. Fees and payment", "Fees are quoted in US dollars and are set out in the engagement letter before work begins. Fixed fees cover only the work described in that letter. Additional work is quoted in advance."],
  ["7. Confidentiality", "Information you share is treated as confidential, subject to the duties that apply to legal practitioners in Kenya. Please do not send sensitive documents until the engagement has been agreed in writing."],
  ["8. Documents you provide", "You are responsible for the accuracy and authenticity of documents you provide. If a document cannot be verified with the issuing body, the work will not proceed on the strength of it."],
  ["9. No guarantee of outcome", "Outcomes depend on facts, the law and decisions of third parties. No result is guaranteed."],
  ["10. Termination", "Either party may end the engagement in writing. Fees for work completed up to that point remain payable under the engagement letter."],
  ["11. Governing law", "These terms are governed by the laws of Kenya. Disputes are subject to the jurisdiction of the courts of Kenya."],
  ["12. Changes", "These terms may be updated. The version in force is the one published on this website at the time the engagement is agreed."],
];

export default function Terms() {
  return (
    <>
      <PageHeader kicker="Terms of Engagement" title="How we work together" intro="Please read these terms before contacting me. They explain what this website is, and what is and is not covered." />
      <Section>
        <div className="border-b border-forest/15">
          {terms.map(([t, body]) => (
            <div key={t} className="grid gap-3 border-t border-forest/15 py-8 md:grid-cols-12 md:gap-10 md:py-10">
              <h2 className="font-serif text-xl text-forest md:col-span-4">{t}</h2>
              <p className="leading-relaxed text-ink/85 md:col-span-8">{body}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
