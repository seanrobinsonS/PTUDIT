import type { Metadata } from "next";
import Link from "next/link";
import {
  TreePine,
  Shield,
  Globe,
  Package,
  ArrowRight,
  CheckCircle,
  Award,
  Truck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "PT Utama Damai Indah Timber | Premium Indonesian Hardwood Exporter",
  description:
    "PT UDIT supplies premium tropical hardwoods — teak, merbau, meranti, and ironwood — from sustainably managed forests in East Kalimantan, Borneo. SVLK certified. Trusted by global buyers.",
  alternates: { canonical: "https://ptudit.com" },
};

const stats = [
  { value: "25+", label: "Years in Timber" },
  { value: "30+", label: "Countries Served" },
  { value: "SVLK", label: "Certified Legal Timber" },
  { value: "Borneo", label: "Source of Origin" },
];

const products = [
  {
    name: "Teak (Jati)",
    latin: "Tectona grandis",
    description:
      "World-renowned for durability, natural oil resistance, and golden-brown beauty. Ideal for luxury furniture and outdoor decking.",
    uses: ["Furniture", "Decking", "Flooring", "Marine"],
  },
  {
    name: "Merbau",
    latin: "Intsia bijuga",
    description:
      "Dense, interlocked grain hardwood with rich reddish-brown tones. Exceptional hardness for structural and flooring applications.",
    uses: ["Flooring", "Structural", "Decking", "Joinery"],
  },
  {
    name: "Meranti",
    latin: "Shorea spp.",
    description:
      "Versatile medium-weight timber in Red and White varieties. Easy to work with, widely used in construction and plywood production.",
    uses: ["Plywood", "Construction", "Joinery", "Panels"],
  },
  {
    name: "Ulin (Ironwood)",
    latin: "Eusideroxylon zwageri",
    description:
      "Borneo's legendary ironwood — extraordinarily dense and naturally resistant to insects, rot, and saltwater.",
    uses: ["Marine", "Piling", "Heavy Construction", "Bridges"],
  },
];

const whyUs = [
  {
    icon: <Shield size={22} aria-hidden="true" />,
    title: "SVLK & PHPL Certified",
    desc: "Full compliance with Indonesia's Timber Legality Verification System and sustainable forest management standards.",
  },
  {
    icon: <TreePine size={22} aria-hidden="true" />,
    title: "Direct from Kalimantan",
    desc: "Sourced directly from our concession areas in East Kalimantan — traceability guaranteed from forest to port.",
  },
  {
    icon: <Globe size={22} aria-hidden="true" />,
    title: "Global Export Experience",
    desc: "Decades of experience shipping to Asia, Europe, the Middle East, and the Americas with full documentation support.",
  },
  {
    icon: <Package size={22} aria-hidden="true" />,
    title: "Custom Specifications",
    desc: "We cut and prepare timber to your exact dimensions, grades, and moisture content requirements.",
  },
  {
    icon: <Award size={22} aria-hidden="true" />,
    title: "Quality Graded Stock",
    desc: "Every shipment graded and inspected to international standards — FAS, Select, #1 Common, and custom grades available.",
  },
  {
    icon: <Truck size={22} aria-hidden="true" />,
    title: "Full Logistics Support",
    desc: "We coordinate container loading, phytosanitary certificates, fumigation, and all export documentation.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative min-h-[90dvh] flex items-center bg-[var(--forest)] overflow-hidden"
        aria-labelledby="hero-heading"
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 w-1/2 h-full opacity-10 bg-gradient-to-bl from-[var(--gold)] to-transparent"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-green-300 text-xs font-semibold uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
              SVLK Certified · East Kalimantan, Borneo
            </div>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6"
            >
              Premium Tropical
              <br />
              <span className="text-[var(--gold-light)]">Hardwood</span> from
              <br />
              the Heart of Borneo
            </h1>

            <p className="text-lg sm:text-xl text-stone-300 leading-relaxed mb-10 max-w-xl">
              PT Utama Damai Indah Timber supplies internationally certified teak, merbau,
              meranti, and ironwood — direct from sustainably managed forests in East Kalimantan
              to buyers worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--forest)] font-semibold rounded-lg transition-colors text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-[var(--forest)]"
              >
                View Product Catalog
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/30 text-white hover:bg-white/10 font-medium rounded-lg transition-colors text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[var(--cream)] border-b border-stone-200" aria-label="Company highlights">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 md:grid-cols-4 divide-x divide-stone-300">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col items-center py-6 px-4 text-center">
                <dt className="order-2 text-xs font-medium text-stone-500 uppercase tracking-wider mt-1">
                  {label}
                </dt>
                <dd className="order-1 text-2xl font-bold text-[var(--forest)]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 lg:py-28 bg-white" aria-labelledby="products-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">
              Our Timber Range
            </p>
            <h2
              id="products-heading"
              className="text-3xl sm:text-4xl font-bold text-[var(--forest)] tracking-tight mb-4"
            >
              Premium Wood Species
            </h2>
            <p className="text-stone-600 max-w-xl mx-auto leading-relaxed">
              Every species carefully selected, graded, and prepared to meet the exacting
              standards of international markets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <article
                key={p.name}
                className="bg-[var(--cream)] rounded-xl p-6 border border-stone-200 hover:border-[var(--teak-light)] hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--forest)]/10 flex items-center justify-center mb-4 group-hover:bg-[var(--forest)]/20 transition-colors">
                  <TreePine size={20} className="text-[var(--forest)]" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-[var(--forest)] text-lg mb-0.5">{p.name}</h3>
                <p className="text-xs italic text-stone-400 mb-3">{p.latin}</p>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.uses.map((u) => (
                    <span
                      key={u}
                      className="text-xs px-2 py-0.5 rounded-full bg-[var(--forest)]/10 text-[var(--forest)] font-medium"
                    >
                      {u}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[var(--forest)] text-[var(--forest)] font-semibold text-sm hover:bg-[var(--forest)] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
            >
              See Full Product Catalog
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why PT UDIT */}
      <section className="py-20 lg:py-28 bg-[var(--cream)]" aria-labelledby="why-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">
              Why Choose Us
            </p>
            <h2
              id="why-heading"
              className="text-3xl sm:text-4xl font-bold text-[var(--forest)] tracking-tight mb-4"
            >
              Your Trusted Timber Partner
            </h2>
            <p className="text-stone-600 max-w-xl mx-auto leading-relaxed">
              From forest to freight, we manage the entire supply chain so you receive quality
              timber with complete legal documentation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-6 border border-stone-200 hover:border-[var(--forest)]/30 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--forest)] text-white flex items-center justify-center mb-4">
                  {icon}
                </div>
                <h3 className="font-semibold text-[var(--forest)] mb-2">{title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications strip */}
      <section className="py-12 bg-white border-y border-stone-200" aria-label="Certifications">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-stone-400 mb-8">
            Legal Compliance & Certifications
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {[
              { code: "SVLK", sub: "Indonesian Timber Legality" },
              { code: "PHPL", sub: "Sustainable Forest Management" },
              { code: "V-Legal", sub: "Export Verification Mark" },
            ].map(({ code, sub }) => (
              <div key={code} className="flex items-center gap-3">
                <CheckCircle size={22} className="text-green-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[var(--forest)] text-sm">{code}</p>
                  <p className="text-xs text-stone-500">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--forest)]" aria-labelledby="cta-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            id="cta-heading"
            className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight"
          >
            Ready to Source Indonesian Hardwood?
          </h2>
          <p className="text-stone-300 text-lg mb-8 leading-relaxed">
            Send us your specifications and we'll prepare a competitive quote with full
            documentation — usually within 48 hours.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--forest)] font-bold rounded-lg transition-colors text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-[var(--forest)]"
          >
            Get a Free Quote
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
