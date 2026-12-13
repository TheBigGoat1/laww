import Link from "next/link";
import { nav, site } from "@/lib/site";
import NavLink from "@/components/NavLink";

export default function SiteHeader() {
  const items = [...nav, { href: "/contact", label: "Contact" }];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground lg:flex lg:h-screen lg:flex-col lg:justify-between lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-9 lg:py-8">
      <div className="flex items-center justify-between gap-4 px-5 py-4 lg:block lg:p-0">
        <Link href="/" className="flex min-w-0 items-center gap-3 lg:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-scales.png" alt="" aria-hidden="true" className="h-11 w-11 shrink-0 [@media(max-height:820px)]:hidden lg:mb-5 lg:h-16 lg:w-16" />
          <div className="min-w-0">
            <span className="block font-display text-xl leading-none text-bone lg:text-4xl lg:leading-[1.05]">{site.name}</span>
            <span className="mt-2 block text-[0.65rem] uppercase tracking-[0.28em] text-navy">{site.title}</span>
          </div>
        </Link>
        <details className="group lg:hidden">
          <summary
            aria-label="Open or close menu"
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center border border-line text-bone transition-colors duration-200 hover:border-navy hover:text-navy focus-visible:outline-2 focus-visible:outline-navy active:border-navy active:bg-navy active:text-white group-open:border-navy group-open:bg-navy group-open:text-white [&::-webkit-details-marker]:hidden"
          >
            <svg className="h-5 w-5 group-open:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <svg className="hidden h-5 w-5 group-open:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </summary>
          <div className="absolute left-0 right-0 top-full max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-line bg-ground px-5 py-2">
            <ul className="divide-y divide-line font-display text-2xl">
              {items.map((item) => (
                <li key={item.href} className="py-4">
                  <NavLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>
      <nav className="hidden lg:block">
        <ul className="space-y-1 border-t border-line">
          {items.map((item) => (
            <li key={item.href} className="border-b border-line">
              <NavLink
                href={item.href}
                label={item.label}
                className="flex items-baseline gap-4 py-3.5 font-display text-xl"
              />
            </li>
          ))}
        </ul>
      </nav>
      <Link
        href="/contact"
        className="whitespace-nowrap mt-8 hidden bg-navy px-5 py-4 text-center text-xs uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-navy-deep lg:block"
      >
        Book a consultation
      </Link>
    </header>
  );
}
