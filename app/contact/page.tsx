import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Get in touch"
        intro="Consultations are private and confidential. Please leave sensitive documents out of your first message."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="border-t border-line lg:col-span-7">
            <p className="border-b border-line py-7 text-xl text-bone/90">
              WhatsApp:{" "}
              <a className="break-all text-green underline underline-offset-4 hover:text-bone" href={site.whatsappLink} target="_blank" rel="noopener noreferrer">
                {site.whatsapp}
              </a>
            </p>
            <p className="border-b border-line py-7 text-xl text-bone/90">
              Phone:{" "}
              <a className="break-all text-green underline underline-offset-4 hover:text-bone" href={site.callLink}>{site.whatsapp}</a>
            </p>
            <p className="border-b border-line py-7 text-xl text-bone/90">
              Email:{" "}
              <a className="break-all text-green underline underline-offset-4 hover:text-bone" href={site.emailLink}>{site.email}</a>
            </p>
            <p className="border-b border-line py-7 text-xl text-bone/90">
              WhatsApp (second line):{" "}
              <a className="break-all text-green underline underline-offset-4 hover:text-bone" href={site.secondaryWhatsappLink} target="_blank" rel="noopener noreferrer">
                {site.secondaryPhone}
              </a>
            </p>
            <p className="border-b border-line py-7 text-xl text-bone/90">Based in: {site.location}</p>
            <p className="py-7 text-xl text-bone/90">{site.hours}</p>
          </div>
          <div className="border-l-2 border-green bg-surface p-8 text-sm leading-relaxed text-dim md:p-10 lg:col-span-5 lg:self-start">
            To open a new matter, use the <a className="text-green underline underline-offset-4 hover:text-bone" href="/start-a-matter">Start a Matter</a> form so I have the details I need before we speak.
          </div>
        </div>
      </Section>
    </>
  );
}
