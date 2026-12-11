import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import ClientIntakeForm from "@/components/ClientIntakeForm";
import { site } from "@/lib/site";

export const metadata = { title: "Start a Matter" };

export default function StartAMatter() {
  return (
    <>
      <PageHeader
        kicker="Start a Matter"
        title="Start your matter or reach me directly"
        intro="Fill in the form below and continue on WhatsApp, or call me directly. Your case file and documents are handled once the engagement is agreed."
      />
      <Section>
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl text-forest">Client intake form</h2>
            <p className="mt-3 mb-10 text-muted">Tell me briefly what you need. I will reply on WhatsApp.</p>
            <ClientIntakeForm />
          </div>
          <aside className="space-y-8 border-l-2 border-forest pl-8">
            <div>
              <h3 className="font-serif text-xl text-forest">Speak with me directly</h3>
              <p className="mt-2 text-sm text-muted">{site.whatsapp}</p>
              <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block bg-forest px-6 py-3 text-white hover:bg-forest-soft">
                WhatsApp me
              </a>
            </div>
            <div>
              <h3 className="font-serif text-xl text-forest">Call</h3>
              <a href={site.callLink} className="mt-2 inline-block text-forest underline underline-offset-4">
                {site.whatsapp}
              </a>
            </div>
            <div>
              <h3 className="font-serif text-xl text-forest">Once engaged</h3>
              <p className="mt-2 text-sm text-muted">
                Your case reference, invoices and documents will be shared through a secure client area once the
                engagement is agreed in writing.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
