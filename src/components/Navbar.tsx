"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)] rounded-md"
            aria-label="PT UDIT – Home"
          >
            <span className="bg-[var(--forest)] text-white rounded-lg p-1.5 group-hover:bg-[var(--forest-light)] transition-colors">
              <TreePine size={20} aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <span className="block font-bold text-[var(--forest)] text-base tracking-tight">PT UDIT</span>
              <span className="block text-[10px] text-stone-500 font-medium uppercase tracking-widest leading-none">
                Timber · Kalimantan
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {links.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)] ${
                      active
                        ? "bg-[var(--cream)] text-[var(--forest)] font-semibold"
                        : "text-stone-600 hover:text-[var(--forest)] hover:bg-stone-100"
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
                className="ml-3 px-5 py-2 rounded-md text-sm font-semibold bg-[var(--forest)] text-white hover:bg-[var(--forest-light)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--forest)]"
              >
                Request a Quote
              </Link>
            </li>
          </ul>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-md text-stone-600 hover:text-[var(--forest)] hover:bg-stone-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div id="mobile-menu" className="md:hidden pb-4 border-t border-stone-100 mt-1 pt-3">
            <ul className="flex flex-col gap-1" role="list">
              {links.map(({ href, label }) => {
                const active = pathname === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className={`block px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        active
                          ? "bg-[var(--cream)] text-[var(--forest)] font-semibold"
                          : "text-stone-600 hover:text-[var(--forest)] hover:bg-stone-100"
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
                  className="block text-center px-4 py-2.5 rounded-md text-sm font-semibold bg-[var(--forest)] text-white hover:bg-[var(--forest-light)] transition-colors"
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
