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
        <div className="grid gap-16 md:grid-cols-2">
          <div className="space-y-6 text-lg text-ink/85">
            <p>
              WhatsApp:{" "}
              <a className="text-forest underline underline-offset-4" href={site.whatsappLink} target="_blank" rel="noopener noreferrer">
                {site.whatsapp}
              </a>
            </p>
            <p>
              Call:{" "}
              <a className="text-forest underline underline-offset-4" href={site.callLink}>{site.whatsapp}</a>
            </p>
            <p>
              Email:{" "}
              <a className="break-all text-forest underline underline-offset-4" href={site.emailLink}>{site.email}</a>
            </p>
            <p>Where I work: {site.location}</p>
            <p>{site.hours}</p>
          </div>
          <div className="text-sm text-muted">
            For a new matter, use the <a className="text-forest underline underline-offset-4" href="/start-a-matter">Start a Matter</a> form so I have the details I need before we speak.
          </div>
        </div>
      </Section>
    </>
  );
}
