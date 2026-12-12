import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-12 pt-14 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-5">
          <p className="font-serif text-2xl leading-tight md:text-3xl">{site.name}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] text-white/70">{site.title}</p>
          <p className="mt-6 text-sm text-white/80">Law Society of Kenya No. {site.lskNumber}</p>
        </div>
        <div className="space-y-3 text-sm text-white/80 md:col-span-4">
          <p>WhatsApp: <a className="hover:text-white" href={site.whatsappLink}>{site.whatsapp}</a></p>
          <p>Email: <a className="break-all hover:text-white" href={site.emailLink}>{site.email}</a></p>
          <p>{site.location}</p>
          <a className="block hover:text-white" href={site.affiliation.href} target="_blank" rel="noopener noreferrer">{site.affiliation.label}</a>
        </div>
        <div className="space-y-3 text-sm text-white/80 md:col-span-3">
          <Link href="/contact" className="block hover:text-white">Contact</Link>
          <Link href="/pricing" className="block hover:text-white">Pricing</Link>
          <Link href="/start-a-matter" className="block hover:text-white">Start a Matter</Link>
          <Link href="/terms" className="block hover:text-white">Terms of Engagement</Link>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-6 py-5 text-sm text-white/80">{site.hours}</p>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-6 py-5 text-xs text-white/60">{site.disclaimer}</p>
      </div>
    </footer>
  );
}
