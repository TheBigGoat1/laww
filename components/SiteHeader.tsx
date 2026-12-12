import Link from "next/link";
import { nav, site } from "@/lib/site";
import NavLink from "@/components/NavLink";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="leading-tight">
          <span className="block font-serif text-lg text-forest">{site.name}</span>
          <span className="block text-[0.65rem] uppercase tracking-[0.22em] text-muted">{site.title}</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm lg:flex">
          {nav.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
          <Link href="/contact" className="bg-forest px-5 py-2.5 text-white hover:bg-forest-soft">
            Book a consultation
          </Link>
        </nav>
        <details className="group lg:hidden">
          <summary aria-label="Open or close menu" className="flex h-11 w-11 cursor-pointer list-none items-center justify-center border border-forest text-forest transition-colors duration-200 group-open:bg-forest group-open:text-white [&::-webkit-details-marker]:hidden">
            <svg className="h-5 w-5 group-open:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <svg className="hidden h-5 w-5 group-open:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </summary>
          <div className="absolute left-0 right-0 top-full max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-forest/10 bg-white px-6 py-4 shadow-sm">
            <ul className="divide-y divide-forest/10 text-base">
              {[...nav, { href: "/contact", label: "Contact" }].map((item) => (
                <li key={item.href} className="py-3.5">
                  <NavLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </header>
  );
}
