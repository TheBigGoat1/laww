import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="grid gap-12 px-6 py-14 md:grid-cols-3 md:px-12 md:py-20">
        <div>
          <p className="font-display text-3xl leading-tight text-bone">{site.name}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] text-copper">{site.title}</p>
          <p className="mt-6 text-sm text-dim">Law Society of Kenya No. {site.lskNumber}</p>
        </div>
        <div className="space-y-3 text-sm text-dim">
          <p>WhatsApp: <a className="text-bone hover:text-copper" href={site.whatsappLink}>{site.whatsapp}</a></p>
          <p>Email: <a className="break-all text-bone hover:text-copper" href={site.emailLink}>{site.email}</a></p>
          <p>{site.location}</p>
          <a className="block text-bone hover:text-copper" href={site.affiliation.href} target="_blank" rel="noopener noreferrer">{site.affiliation.label}</a>
        </div>
        <div className="space-y-3 text-sm text-dim">
          <Link href="/contact" className="block text-bone hover:text-copper">Contact</Link>
          <Link href="/pricing" className="block text-bone hover:text-copper">Pricing</Link>
          <Link href="/start-a-matter" className="block text-bone hover:text-copper">Start a Matter</Link>
          <Link href="/terms" className="block text-bone hover:text-copper">Engagement terms</Link>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="px-6 py-5 text-sm text-dim md:px-12">{site.hours}</p>
      </div>
      <div className="border-t border-line">
        <p className="px-6 py-5 text-xs text-dim/80 md:px-12">{site.disclaimer}</p>
      </div>
    </footer>
  );
}
