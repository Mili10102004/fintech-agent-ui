"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function MarketingHeader() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/features", label: "Features" },
    { href: "/about", label: "About" },
    { href: "/integrations", label: "Integrations" },
    { href: "/faq", label: "FAQ" },
    { href: "/pricing", label: "Pricing" },
    { href: "/login", label: "Log in" },
  ];

  return (
    <nav>
      <Link href="/" className="nav-logo">
        Chana<span>kya</span>
      </Link>
      <div className="nav-links">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? "active" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <Link href="/signup" className="nav-cta">
        Get Started Free
      </Link>
    </nav>
  );
}
