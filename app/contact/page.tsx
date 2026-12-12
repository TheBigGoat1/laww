import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Speak with me directly"
        intro="Consultations are private and confidential. Please do not send sensitive documents in your first message."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="border-y border-forest/15 lg:col-span-7">
            <p className="border-b border-forest/15 py-6 text-lg text-ink/85">
              WhatsApp:{" "}
              <a className="break-all text-forest underline underline-offset-4" href={site.whatsappLink} target="_blank" rel="noopener noreferrer">
                {site.whatsapp}
              </a>
            </p>
            <p className="border-b border-forest/15 py-6 text-lg text-ink/85">
              Call:{" "}
              <a className="break-all text-forest underline underline-offset-4" href={site.callLink}>{site.whatsapp}</a>
            </p>
            <p className="border-b border-forest/15 py-6 text-lg text-ink/85">
              Email:{" "}
              <a className="break-all text-forest underline underline-offset-4" href={site.emailLink}>{site.email}</a>
            </p>
            <p className="border-b border-forest/15 py-6 text-lg text-ink/85">Where I work: {site.location}</p>
            <p className="py-6 text-lg text-ink/85">{site.hours}</p>
          </div>
          <div className="bg-white p-8 text-sm leading-relaxed text-muted md:p-10 lg:col-span-5 lg:self-start">
            For a new matter, use the <a className="text-forest underline underline-offset-4" href="/start-a-matter">Start a Matter</a> form so I have the details I need before we speak.
          </div>
        </div>
      </Section>
    </>
  );
}
