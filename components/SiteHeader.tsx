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
          <summary className="flex min-h-11 cursor-pointer list-none items-center border border-forest px-5 py-2 text-sm text-forest transition-colors duration-200 group-open:bg-forest group-open:text-white">
            Menu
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
