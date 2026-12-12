import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl">{site.name}</p>
          <p className="mt-1 text-sm text-white/70">{site.title}</p>
          <p className="mt-3 text-sm text-white/80">Law Society of Kenya No. {site.lskNumber}</p>
        </div>
        <div className="text-sm text-white/80 space-y-2">

          <p>WhatsApp: <a className="hover:text-white" href={site.whatsappLink}>{site.whatsapp}</a></p>
          <p>Email: <a className="break-all hover:text-white" href={site.emailLink}>{site.email}</a></p>
          <p>{site.location}</p>
          <a className="block hover:text-white" href={site.affiliation.href} target="_blank" rel="noopener noreferrer">{site.affiliation.label}</a>
        </div>
        <div className="text-sm text-white/80 space-y-2">
          <Link href="/contact" className="block hover:text-white">Contact</Link>
          <Link href="/pricing" className="block hover:text-white">Pricing</Link>
          <Link href="/start-a-matter" className="block hover:text-white">Start a Matter</Link>
          <Link href="/terms" className="block hover:text-white">Terms of Engagement</Link>
        </div>
      </div>
      <p className="border-t border-white/15 px-6 py-4 text-center text-sm text-white/80">{site.hours}</p>
      <p className="border-t border-white/15 px-6 py-5 text-center text-xs text-white/60">{site.disclaimer}</p>
    </footer>
  );
}
