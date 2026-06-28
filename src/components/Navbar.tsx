"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, TreePine } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-white/95 backdrop-blur-sm border-b border-stone-200 shadow-sm"
          : "bg-transparent border-b border-white/10"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] rounded-md"
            aria-label="PT UDIT – Home"
          >
            <span className={`rounded-lg p-1.5 transition-colors ${scrolled || !isHome ? "bg-[var(--forest)] text-white" : "bg-white/15 text-white"}`}>
              <TreePine size={20} aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <span className={`block font-bold text-base tracking-tight transition-colors ${scrolled || !isHome ? "text-[var(--forest)]" : "text-white"}`}>
                PT UDIT
              </span>
              <span className={`block text-[10px] font-medium uppercase tracking-widest leading-none transition-colors ${scrolled || !isHome ? "text-stone-500" : "text-green-300"}`}>
                Timber · Kalimantan
              </span>
            </div>
          </Link>

          <ul className="hidden md:flex items-center gap-1" role="list">
            {links.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                      active
                        ? scrolled || !isHome
                          ? "bg-[var(--cream)] text-[var(--forest)] font-semibold"
                          : "bg-white/15 text-white font-semibold"
                        : scrolled || !isHome
                        ? "text-stone-600 hover:text-[var(--forest)] hover:bg-stone-100"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/contact"
                className="ml-3 px-5 py-2 rounded-md text-sm font-semibold bg-[var(--gold)] text-[var(--forest)] hover:bg-[var(--gold-light)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--gold)]"
              >
                Request a Quote
              </Link>
            </li>
          </ul>

          <button
            className={`md:hidden p-2 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${scrolled || !isHome ? "text-stone-600 hover:bg-stone-100" : "text-white hover:bg-white/10"}`}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="md:hidden pb-4 border-t border-stone-100 bg-white mt-1 pt-3">
            <ul className="flex flex-col gap-1" role="list">
              {links.map(({ href, label }) => {
                const active = pathname === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className={`block px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        active ? "bg-[var(--cream)] text-[var(--forest)] font-semibold" : "text-stone-600 hover:text-[var(--forest)] hover:bg-stone-100"
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="block text-center px-4 py-2.5 rounded-md text-sm font-semibold bg-[var(--gold)] text-[var(--forest)] hover:bg-[var(--gold-light)] transition-colors"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
