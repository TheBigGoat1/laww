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
        title="Begin your matter or contact me directly"
        intro="Complete the form and continue on WhatsApp, or call me directly. Your file and documents are handled once the engagement is confirmed in writing."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-serif text-3xl text-bone">Enquiry form</h2>
            <p className="mt-3 mb-10 text-dim">Briefly tell me what you need. I will reply on WhatsApp.</p>
            <ClientIntakeForm />
          </div>
          <aside className="space-y-10 border border-line bg-surface p-8 md:p-10 lg:col-span-5 lg:self-start">
            <div>
              <h3 className="font-serif text-xl text-bone">Message me directly</h3>
              <p className="mt-2 text-sm text-dim">{site.whatsapp}</p>
              <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block bg-green px-6 py-3 text-sm uppercase tracking-[0.14em] text-white hover:bg-green-deep">
                WhatsApp me
              </a>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="font-serif text-xl text-bone">Second line</h3>
              <p className="mt-2 text-sm text-dim">{site.secondaryPhone}</p>
              <a href={site.secondaryWhatsappLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block bg-green px-6 py-3 text-sm uppercase tracking-[0.14em] text-white hover:bg-green-deep">
                WhatsApp this number
              </a>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="font-serif text-xl text-bone">Call</h3>
              <a href={site.callLink} className="mt-2 inline-block text-green underline underline-offset-4 hover:text-bone">
                {site.whatsapp}
              </a>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="font-serif text-xl text-bone">After engagement</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">
                Your case reference, invoices and documents will be made available through a secure client area once the
                engagement is confirmed in writing.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
