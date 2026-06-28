import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Globe, Package, ArrowRight, CheckCircle, Award, Truck, TreePine, Layers } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import MarqueeBar from "@/components/MarqueeBar";

export const metadata: Metadata = {
  title: "PT Utama Damai Indah Timber | FSC Certified Indonesian Hardwood Exporter",
  description:
    "PT UDIT supplies FSC certified, SVLK verified premium tropical hardwoods from sustainably managed forests in East Kalimantan, Borneo. Teak, merbau, meranti, and ironwood for international buyers worldwide.",
  alternates: { canonical: "https://ptudit.com" },
};

const stats = [
  { value: "49,000+", label: "Hectares Managed" },
  { value: "30+", label: "Export Destinations" },
  { value: "FSC", label: "Certified" },
  { value: "55 Yrs", label: "Concession Tenure" },
];

const products = [
  {
    name: "Teak (Jati)",
    latin: "Tectona grandis",
    description: "World-renowned for durability, natural oil resistance, and golden-brown beauty. The benchmark of quality in luxury furniture and outdoor decking.",
    uses: ["Furniture", "Decking", "Flooring", "Marine"],
  },
  {
    name: "Merbau",
    latin: "Intsia bijuga",
    description: "Dense, interlocked grain hardwood with rich reddish-brown tones. Exceptional hardness for high-traffic flooring and structural applications.",
    uses: ["Flooring", "Structural", "Decking", "Joinery"],
  },
  {
    name: "Meranti",
    latin: "Shorea spp.",
    description: "Versatile medium-weight timber in Red and White varieties. Easy to work with, widely used in construction and plywood production globally.",
    uses: ["Plywood", "Construction", "Joinery", "Panels"],
  },
  {
    name: "Ulin (Ironwood)",
    latin: "Eusideroxylon zwageri",
    description: "Borneo's legendary ironwood. Extraordinarily dense and naturally resistant to insects, rot, and saltwater. An engineering timber like no other.",
    uses: ["Marine", "Piling", "Heavy Construction", "Bridges"],
  },
];

const whyUs = [
  {
    icon: <Shield size={22} aria-hidden="true" />,
    title: "FSC, SVLK and PHPL Certified",
    desc: "Full compliance across voluntary FSC and mandatory SVLK frameworks. Every shipment carries complete chain-of-custody documentation.",
  },
  {
    icon: <TreePine size={22} aria-hidden="true" />,
    title: "Direct from Kalimantan",
    desc: "Sourced directly from our concession areas in East Kalimantan. Full traceability guaranteed from forest floor to shipping container.",
  },
  {
    icon: <Globe size={22} aria-hidden="true" />,
    title: "Global Export Experience",
    desc: "Decades of experience shipping to Asia, Europe, the Middle East, and the Americas with complete documentation for each jurisdiction.",
  },
  {
    icon: <Package size={22} aria-hidden="true" />,
    title: "Custom Specifications",
    desc: "We cut and prepare timber to your exact dimensions, grades, and moisture content requirements. No standard sizes only.",
  },
  {
    icon: <Award size={22} aria-hidden="true" />,
    title: "Internationally Graded Stock",
    desc: "Every shipment graded and inspected to international standards. FAS, Select, No.1 Common, and custom grades available.",
  },
  {
    icon: <Truck size={22} aria-hidden="true" />,
    title: "Full Logistics Support",
    desc: "We coordinate container loading, phytosanitary certificates, fumigation, and all export documentation end to end.",
  },
];

const groupCompanies = [
  {
    name: "PT Gunung Gajah Abadi",
    role: "Forest Concession",
    desc: "Natural forest management and sustainable timber harvesting across East Kalimantan.",
  },
  {
    name: "PT Karya Lestari",
    role: "Forest Concession",
    desc: "49,123 Ha IUPHHK-HA concession in Kelay District, Berau. FSC and PHPL certified.",
  },
  {
    name: "PT Agung Sejahtra Bhakti",
    role: "Primary Processing",
    desc: "Integrated sawmill and primary wood processing facility serving group production.",
  },
  {
    name: "PT Synergy Indo Prima",
    role: "Group Holding",
    desc: "Strategic holding and investment arm coordinating group-wide operations and partnerships.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative min-h-[100dvh] flex flex-col justify-end bg-[var(--forest-deep)] overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* Animated gradient mesh background */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 70% 40%, #2d5a42 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 10% 80%, #1a3a2a 0%, transparent 50%), #0f2318",
          }}
          aria-hidden="true"
        />

        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />

        {/* Floating decorative ring */}
        <div
          className="absolute right-10 top-1/4 w-72 h-72 lg:w-96 lg:h-96 rounded-full border border-white/5 animate-float hidden md:block"
          aria-hidden="true"
        />
        <div
          className="absolute right-20 top-1/3 w-48 h-48 lg:w-64 lg:h-64 rounded-full border border-[var(--gold)]/10 animate-float hidden md:block"
          style={{ animationDelay: "-2.5s" }}
          aria-hidden="true"
        />
        <div
          className="absolute right-32 top-[38%] w-28 h-28 lg:w-36 lg:h-36 rounded-full bg-[var(--gold)]/5 animate-float hidden md:block"
          style={{ animationDelay: "-1.2s" }}
          aria-hidden="true"
        />

        {/* Gold accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--gold)]/30 to-transparent hidden lg:block" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28 pt-28">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="hero-badge inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/8 border border-white/10 text-xs font-semibold uppercase tracking-widest text-green-300 mb-10 backdrop-blur-sm">
              <span className="pulse-dot w-2 h-2 rounded-full bg-green-400 shrink-0" aria-hidden="true" />
              FSC Certified · SVLK Verified · East Kalimantan, Borneo
            </div>

            {/* Main heading */}
            <h1 id="hero-heading" className="mb-8">
              <span className="hero-line-1 block text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.0] tracking-tight">
                Indonesia&apos;s
              </span>
              <span className="hero-line-2 block text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.0] tracking-tight mt-1">
                <span className="gold-shimmer">Premier Hardwood</span>
              </span>
              <span className="hero-line-3 block text-5xl sm:text-6xl lg:text-7xl font-bold text-white/90 leading-[1.0] tracking-tight mt-1">
                Exporter
              </span>
            </h1>

            <p className="hero-line-3 text-lg sm:text-xl text-stone-400 leading-relaxed mb-10 max-w-xl">
              PT Utama Damai Indah Timber. Premium tropical hardwoods sourced from certified,
              sustainably managed forests in East Kalimantan. Trusted by buyers across 30 countries.
            </p>

            <div className="hero-cta flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--forest-deep)] font-bold rounded-lg transition-all duration-200 text-sm hover:shadow-lg hover:shadow-[var(--gold)]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
              >
                View Product Catalog
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/20 text-white hover:bg-white/10 font-medium rounded-lg transition-colors text-sm backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Bottom stats strip inside hero */}
          <dl className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col items-center py-5 px-4 text-center bg-white/5 backdrop-blur-sm">
                <dd className="text-2xl sm:text-3xl font-bold text-[var(--gold)]">{value}</dd>
                <dt className="text-xs font-medium text-stone-400 uppercase tracking-wider mt-1">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── MARQUEE BAR ── */}
      <MarqueeBar />

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-24 lg:py-32 bg-white" aria-labelledby="products-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">
              Our Timber Range
            </p>
            <h2 id="products-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--forest)] tracking-tight mb-5">
              Premium Wood Species
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
              Every species carefully selected, graded, and prepared to meet the exacting standards
              of international markets.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <AnimateOnScroll key={p.name} delay={(i % 4 + 1) as 1 | 2 | 3 | 4}>
                <article className="card-glow bg-[var(--cream)] rounded-2xl p-6 border border-stone-200 h-full">
                  <div className="w-11 h-11 rounded-xl bg-[var(--forest)] flex items-center justify-center mb-5">
                    <TreePine size={20} className="text-[var(--gold)]" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-[var(--forest)] text-lg mb-0.5">{p.name}</h3>
                  <p className="text-xs italic text-stone-400 mb-3">{p.latin}</p>
                  <p className="text-sm text-stone-600 leading-relaxed mb-4">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {p.uses.map((u) => (
                      <span key={u} className="text-xs px-2 py-0.5 rounded-full bg-[var(--forest)]/10 text-[var(--forest)] font-medium">
                        {u}
                      </span>
                    ))}
                  </div>
                </article>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="text-center mt-12" delay={2}>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-[var(--forest)] text-[var(--forest)] font-semibold text-sm hover:bg-[var(--forest)] hover:text-white transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
            >
              See Full Product Catalog
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── CERTIFICATIONS FEATURE ── */}
      <section className="py-20 bg-[var(--forest)] overflow-hidden" aria-labelledby="certs-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimateOnScroll>
              <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-4">
                Compliance and Trust
              </p>
              <h2 id="certs-heading" className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-6">
                Certified at Every Level of the Supply Chain
              </h2>
              <p className="text-stone-300 leading-relaxed mb-8">
                Our certifications exceed the import requirements of the EU Timber Regulation,
                US Lacey Act, Japan Clean Wood Act, and Australian Illegal Logging Prohibition Act.
                Every shipment arrives with complete legal documentation.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[var(--gold)] font-semibold text-sm hover:text-[var(--gold-light)] transition-colors"
              >
                Learn about our certifications
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </AnimateOnScroll>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { code: "FSC", name: "Forest Stewardship Council", desc: "Voluntary international certification for responsible forest management." },
                { code: "SVLK", name: "Timber Legality System", desc: "Mandatory Indonesian timber legality verification for all exports." },
                { code: "PHPL", name: "Sustainable Management", desc: "Independently audited sustainable production forest management." },
              ].map(({ code, name, desc }, i) => (
                <AnimateOnScroll key={code} delay={(i + 1) as 1 | 2 | 3}>
                  <div className="bg-white/8 border border-white/10 rounded-2xl p-5 backdrop-blur-sm hover:bg-white/12 transition-colors">
                    <p className="text-2xl font-bold text-[var(--gold)] mb-1">{code}</p>
                    <p className="text-xs font-semibold text-green-300 mb-2">{name}</p>
                    <p className="text-xs text-stone-400 leading-relaxed">{desc}</p>
                    <CheckCircle size={14} className="text-green-400 mt-3" aria-hidden="true" />
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY PT UDIT ── */}
      <section className="py-24 lg:py-32 bg-[var(--cream)]" aria-labelledby="why-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">
              Why Choose Us
            </p>
            <h2 id="why-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--forest)] tracking-tight mb-5">
              Your Trusted Timber Partner
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
              From forest to freight, we manage the entire supply chain so you receive quality
              timber with complete legal documentation.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map(({ icon, title, desc }, i) => (
              <AnimateOnScroll key={title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="card-glow bg-white rounded-2xl p-6 border border-stone-200 h-full">
                  <div className="w-11 h-11 rounded-xl bg-[var(--forest)] text-[var(--gold)] flex items-center justify-center mb-5">
                    {icon}
                  </div>
                  <h3 className="font-semibold text-[var(--forest)] mb-2 text-[15px]">{title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── GROUP COMPANIES ── */}
      <section className="py-24 bg-white border-t border-stone-100" aria-labelledby="group-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">
              Our Business Group
            </p>
            <h2 id="group-heading" className="text-3xl sm:text-4xl font-bold text-[var(--forest)] tracking-tight mb-5">
              Part of a Vertically Integrated Timber Group
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
              PT UDIT operates within a group of established forestry and timber processing
              companies spanning forest concessions, sawmilling, and export trading across
              East Kalimantan.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {groupCompanies.map(({ name, role, desc }, i) => (
              <AnimateOnScroll key={name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="card-glow bg-[var(--cream)] rounded-2xl p-6 border border-stone-200 h-full">
                  <div className="w-10 h-10 rounded-xl bg-[var(--forest)]/10 flex items-center justify-center mb-4">
                    <Layers size={18} className="text-[var(--forest)]" aria-hidden="true" />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--teak)] mb-1">{role}</p>
                  <h3 className="font-bold text-[var(--forest)] text-sm mb-3 leading-snug">{name}</h3>
                  <p className="text-xs text-stone-500 leading-relaxed">{desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="mt-12 text-center text-xs text-stone-400" delay={2}>
            All group companies operate under Indonesian government-issued concession permits with FSC, SVLK, and PHPL certifications.
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-[var(--forest-deep)] relative overflow-hidden" aria-labelledby="cta-heading">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: "radial-gradient(ellipse 60% 80% at 80% 50%, var(--gold) 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />
        <AnimateOnScroll className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="cta-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 tracking-tight">
            Ready to Source Indonesian Hardwood?
          </h2>
          <p className="text-stone-400 text-lg mb-10 leading-relaxed">
            Send us your specifications and we will prepare a competitive quote with full
            documentation. Typically within 48 business hours.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--forest-deep)] font-bold rounded-xl transition-all duration-200 text-sm hover:shadow-xl hover:shadow-[var(--gold)]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            Get a Free Quote
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </AnimateOnScroll>
      </section>
    </>
  );
}
