"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  { href: "/about", label: "About" },
  { href: "/analyst-program", label: "Analyst Program" },
  { href: "/team", label: "Team" },
  { href: "/placements", label: "Placements" },
  { href: "/join", label: "Join" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-lpc-ink/8 bg-white/92 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Logo />
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => {
            const active = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[0.9rem] transition-colors ${
                  active
                    ? "font-semibold text-lpc-purple-deep after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-lpc-purple"
                    : "font-medium text-lpc-charcoal hover:text-lpc-purple"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="bg-lpc-purple px-5 py-2.5 text-[0.9rem] font-medium text-white transition-colors hover:bg-lpc-purple-light"
            aria-current={pathname?.startsWith("/contact") ? "page" : undefined}
          >
            Contact
          </Link>
        </div>
        <button
          type="button"
          className="p-2 text-lpc-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-lpc-ink/8 bg-white px-5 pb-6 pt-2 lg:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block border-b border-lpc-ink/6 py-3.5 text-[1rem] ${
                pathname?.startsWith(link.href)
                  ? "font-semibold text-lpc-purple-deep"
                  : "font-medium text-lpc-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-5 block bg-lpc-purple px-5 py-3 text-center font-medium text-white"
          >
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
