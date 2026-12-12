"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`transition-colors duration-200 hover:text-forest active:text-forest ${
        active ? "font-semibold text-forest underline decoration-gold-soft decoration-2 underline-offset-8" : "text-ink/70"
      } ${className}`}
    >
      {label}
    </Link>
  );
}
