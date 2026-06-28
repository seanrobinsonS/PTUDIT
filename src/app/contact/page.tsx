import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, Globe } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Contact and Inquiry – PT UDIT | Request a Timber Quote",
  description:
    "Contact PT Utama Damai Indah Timber to request a quote for FSC certified Indonesian tropical hardwood. Send your species, dimensions, volume, and destination. We respond within 48 hours.",
  alternates: { canonical: "https://ptudit.com/contact" },
};

const contactDetails = [
  {
    icon: <MapPin size={18} aria-hidden="true" />,
    label: "Head Office",
    value: "Jl. Kartini No. 26, Samarinda\nEast Kalimantan, Indonesia",
    href: undefined,
  },
  {
    icon: <MapPin size={18} aria-hidden="true" />,
    label: "Operations",
    value: "Kelay District, Berau Regency\nEast Kalimantan, Indonesia",
    href: undefined,
  },
  {
    icon: <Mail size={18} aria-hidden="true" />,
    label: "Email",
    value: "info@ptudit.com",
    href: "mailto:info@ptudit.com",
  },
  {
    icon: <Phone size={18} aria-hidden="true" />,
    label: "Phone",
    value: "+62 (0541) 742756",
    href: "tel:+6205417427556",
  },
  {
    icon: <Clock size={18} aria-hidden="true" />,
    label: "Business Hours",
    value: "Mon to Fri, 08:00 to 17:00 WITA\n(UTC+8, East Kalimantan Time)",
    href: undefined,
  },
  {
    icon: <Globe size={18} aria-hidden="true" />,
    label: "Export Markets",
    value: "Asia, Europe, Middle East, Americas\nAustralia and Pacific",
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-[var(--forest-deep)] py-24 lg:py-32 relative overflow-hidden" aria-labelledby="contact-heading">
        <div className="absolute inset-0 opacity-25" style={{ background: "radial-gradient(ellipse 60% 70% at 20% 60%, #2d5a42, transparent)" }} aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-4 hero-badge">
              Get in Touch
            </p>
            <h1
              id="contact-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-tight hero-line-1"
            >
              Request a Quote or
              <br />
              Send an Inquiry
            </h1>
            <p className="text-stone-400 text-lg leading-relaxed hero-line-2">
              Tell us your species, dimensions, volume, and destination port. We will respond
              within 48 business hours with pricing, availability, and full documentation details.
            </p>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 lg:py-24 bg-white" aria-label="Contact form and details">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form — wider column */}
            <div className="lg:col-span-3">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[var(--forest)] mb-2">
                  Timber Inquiry Form
                </h2>
                <p className="text-stone-500 text-sm">
                  All fields marked <span className="text-red-500">*</span> are required.
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Contact details */}
            <div className="lg:col-span-2">
              <div className="bg-[var(--cream)] rounded-2xl p-6 sm:p-8 border border-stone-200 sticky top-24">
                <h2 className="text-lg font-bold text-[var(--forest)] mb-6">
                  Contact Information
                </h2>
                <ul className="space-y-5" role="list">
                  {contactDetails.map(({ icon, label, value, href }) => (
                    <li key={label} className="flex gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[var(--forest)]/10 text-[var(--forest)] flex items-center justify-center shrink-0 mt-0.5">
                        {icon}
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-0.5">
                          {label}
                        </p>
                        {href ? (
                          <a
                            href={href}
                            className="text-sm text-stone-700 hover:text-[var(--forest)] transition-colors font-medium focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--forest)] rounded"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-sm text-stone-700 whitespace-pre-line">{value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-stone-200">
                  <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">
                    What to Include in Your Inquiry
                  </p>
                  <ul className="space-y-2 text-sm text-stone-600" role="list">
                    {[
                      "Species required (e.g. Teak, Merbau)",
                      "Dimensions (thickness × width × length)",
                      "Volume (CBM or container quantity)",
                      "Grade and moisture content preference",
                      "Destination port and country",
                      "Required certifications (SVLK, FSC, etc.)",
                      "Timeline / target delivery date",
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-[var(--forest)] font-bold mt-0.5 shrink-0" aria-hidden="true">·</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location note */}
      <section className="py-12 bg-[var(--cream)] border-t border-stone-200" aria-label="Location">
        <AnimateOnScroll className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-lg font-bold text-[var(--forest)] mb-3">
            Our Location in East Kalimantan
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Our head office is located at Jl. Kartini No. 26, Samarinda, East Kalimantan.
            Operations are based in Kelay District, Berau Regency, reachable by air to
            Tanjung Redeb (Berau Airport) from Balikpapan or Samarinda. We welcome
            international buyers and industry partners for facility visits by prior arrangement.
          </p>
          <p className="text-xs text-stone-400 mt-3">
            Nearest export ports: Samarinda, Balikpapan, Tarakan
          </p>
        </AnimateOnScroll>
      </section>
    </>
  );
}
