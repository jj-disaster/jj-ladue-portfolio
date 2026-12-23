"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Sketch order: Contact, Work, About. Work is the landing page (and owns /work/*).
const ITEMS = [
  { href: "/contact/", label: "Contact", match: (p: string) => p.startsWith("/contact") },
  { href: "/", label: "Work", match: (p: string) => p === "/" || p.startsWith("/work") },
  { href: "/about/", label: "About", match: (p: string) => p.startsWith("/about") },
];

export default function SiteNav() {
  const raw = usePathname() || "/";
  const path = raw.replace(/\/+$/, "") || "/";

  return (
    <header className="site-head">
      <div className="shell site-head__inner">
        <nav className="site-nav" aria-label="Primary">
          {ITEMS.map((item) => {
            const active = item.match(path);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="site-nav__link"
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
