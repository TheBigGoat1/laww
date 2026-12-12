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
      className={`transition-colors duration-200 hover:text-oxblood ${active ? "text-oxblood" : "text-bone/80"} ${className}`}
    >
      {label}
    </Link>
  );
}
