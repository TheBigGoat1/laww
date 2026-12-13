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
        title="Start an enquiry or contact me"
        intro="Fill in the form and carry on in WhatsApp, or phone me. Files and documents are opened once the engagement is confirmed in writing."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-display text-3xl text-bone">Enquiry form</h2>
            <p className="mt-3 mb-10 text-dim">Tell me what you need in a sentence or two. I reply on WhatsApp.</p>
            <ClientIntakeForm />
          </div>
          <aside className="space-y-10 border border-line bg-surface p-8 md:p-10 lg:col-span-5 lg:self-start">
            <div>
              <h3 className="font-display text-xl text-bone">Message me directly</h3>
              <p className="mt-2 text-sm text-dim">{site.whatsapp}</p>
              <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap mt-5 inline-block bg-navy px-6 py-3 text-sm uppercase tracking-[0.14em] text-white hover:bg-navy-deep">
                WhatsApp me
              </a>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="font-display text-xl text-bone">Call</h3>
              <a href={site.callLink} className="mt-2 inline-block text-navy underline underline-offset-4 hover:text-bone">
                {site.whatsapp}
              </a>
            </div>
            <div className="border-t border-line pt-8">
              <h3 className="font-display text-xl text-bone">After engagement</h3>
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
