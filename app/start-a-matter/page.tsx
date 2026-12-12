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
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl text-bone">Client intake form</h2>
            <p className="mt-3 mb-10 text-dim">Tell me briefly what you need. I will reply on WhatsApp.</p>
            <ClientIntakeForm />
          </div>
          <aside className="space-y-10 border border-line bg-surface p-8 md:p-10 lg:col-span-4 lg:col-start-9 lg:self-start">
            <div>
              <h3 className="font-serif text-xl text-bone">Speak with me directly</h3>
              <p className="mt-2 text-sm text-dim">{site.whatsapp}</p>
              <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block bg-oxblood px-6 py-3 text-sm uppercase tracking-[0.14em] text-white hover:bg-oxblood-deep">
                WhatsApp me
              </a>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="font-serif text-xl text-bone">Second line</h3>
              <p className="mt-2 text-sm text-dim">{site.secondaryPhone}</p>
              <a href={site.secondaryWhatsappLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block bg-oxblood px-6 py-3 text-sm uppercase tracking-[0.14em] text-white hover:bg-oxblood-deep">
                WhatsApp this number
              </a>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="font-serif text-xl text-bone">Call</h3>
              <a href={site.callLink} className="mt-2 inline-block text-oxblood underline underline-offset-4 hover:text-bone">
                {site.whatsapp}
              </a>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="font-serif text-xl text-bone">Once engaged</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">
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
