import Link from "next/link";
import { TreePine, Mail, Phone, MapPin, Globe } from "lucide-react";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--forest)] text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="bg-white/10 rounded-lg p-1.5">
                <TreePine size={20} aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <span className="block font-bold text-base">PT UDIT</span>
                <span className="block text-[10px] text-green-300 font-medium uppercase tracking-widest">
                  Utama Damai Indah Timber
                </span>
              </div>
            </div>
            <p className="text-stone-300 text-sm leading-relaxed max-w-xs">
              Premium tropical hardwoods sourced from the sustainably managed forests of East Kalimantan,
              Borneo — serving international buyers worldwide.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-green-300 font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-green-400" aria-hidden="true" />
              SVLK Certified &nbsp;·&nbsp; PHPL Verified
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-stone-400 mb-4">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-stone-300 hover:text-white transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-stone-400 mb-4">
              Contact
            </h3>
            <ul className="flex flex-col gap-3" role="list">
              <li className="flex items-start gap-3 text-sm text-stone-300">
                <MapPin size={16} className="mt-0.5 shrink-0 text-green-400" aria-hidden="true" />
                <span>Jl. Kartini No. 26, Samarinda<br />East Kalimantan, Indonesia</span>
              </li>
              <li>
                <a
                  href="mailto:info@ptudit.com"
                  className="flex items-center gap-3 text-sm text-stone-300 hover:text-white transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
                >
                  <Mail size={16} className="shrink-0 text-green-400" aria-hidden="true" />
                  info@ptudit.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+6205417427556"
                  className="flex items-center gap-3 text-sm text-stone-300 hover:text-white transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
                >
                  <Phone size={16} className="shrink-0 text-green-400" aria-hidden="true" />
                  +62 (0541) 742756
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-stone-300">
                <Globe size={16} className="shrink-0 text-green-400" aria-hidden="true" />
                Exporting globally
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} PT Utama Damai Indah Timber. All rights reserved.</p>
          <p>East Kalimantan, Borneo, Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
