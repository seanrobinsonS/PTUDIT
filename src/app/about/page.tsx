import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Leaf, Users, Globe, ArrowRight, TreePine, Layers } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "About Us – PT UDIT | Indonesian Timber Group",
  description:
    "PT Utama Damai Indah Timber is part of a vertically integrated East Kalimantan timber group. FSC certified, SVLK verified, and PHPL accredited. Committed to sustainable forest management and international trade.",
  alternates: { canonical: "https://ptudit.com/about" },
};

const values = [
  {
    icon: <Leaf size={20} aria-hidden="true" />,
    title: "Sustainability First",
    desc: "We manage our forest concessions under the PHPL framework, ensuring every cubic meter harvested is within sustainable yield limits — preserving Borneo's biodiversity for future generations.",
  },
  {
    icon: <CheckCircle size={20} aria-hidden="true" />,
    title: "Full Legal Compliance",
    desc: "All timber carries SVLK verification (V-Legal mark) and FSC certification. We provide complete chain-of-custody documentation for every shipment, meeting EU, US, Japanese, and Australian regulations.",
  },
  {
    icon: <Users size={20} aria-hidden="true" />,
    title: "Community Partnership",
    desc: "Our operations support local communities in Kelay District, Berau Regency, through employment, infrastructure development, and collaboration with indigenous forest communities.",
  },
  {
    icon: <Globe size={20} aria-hidden="true" />,
    title: "International Standards",
    desc: "We supply global markets across Asia, Europe, the Middle East, and the Americas. Adapting to each region's import requirements, phytosanitary standards, and documentation needs.",
  },
];

const certifications = [
  {
    code: "FSC",
    full: "Forest Stewardship Council",
    desc: "Voluntary international certification for responsible forest management. Assessed by Rainforest Alliance and PT Mutu Agung Lestari. FSC certification demonstrates our commitment to environmental, social, and economic standards beyond legal compliance.",
    valid: "Certified. Resertification completed 2022.",
  },
  {
    code: "SVLK",
    full: "Sistem Verifikasi Legalitas Kayu",
    desc: "Indonesia's mandatory Timber Legality Verification System. Ensures all timber is legally harvested and meets national and international trade regulations including EUTR and US Lacey Act. All exports carry the V-Legal mark.",
    valid: "Mandatory for all Indonesian timber exporters",
  },
  {
    code: "PHPL",
    full: "Pengelolaan Hutan Produksi Lestari",
    desc: "Sustainable Production Forest Management certification. Audited annually by accredited third-party bodies to ensure ecological, social, and economic sustainability of our forest concession. Rated BAIK (Good) since 2014.",
    valid: "5-year certificate with annual surveillance audits",
  },
];

const milestones = [
  { year: "Founded", event: "PT UDIT established in East Kalimantan to manage and trade premium tropical hardwoods from the Berau Regency region." },
  { year: "Expanded", event: "Concession areas in Kelay District developed into full-scale sustainable operations. Direct supply chains from natural forest to international ports established." },
  { year: "Certified", event: "Achieved FSC, SVLK, and PHPL accreditation, opening direct access to regulated markets in the EU, USA, Japan, and Australia." },
  { year: "Today", event: "Serving 30+ countries as part of a vertically integrated timber group, backed by complete legal documentation and global logistics capabilities." },
];

const groupCompanies = [
  { name: "PT Gunung Gajah Abadi", role: "Forest Concession", desc: "Natural forest management and sustainable timber harvesting across East Kalimantan Borneo." },
  { name: "PT Karya Lestari", role: "Forest Concession", desc: "49,123 Ha IUPHHK-HA concession in Kelay District, Berau. FSC and PHPL certified with BAIK rating." },
  { name: "PT Agung Sejahtra Bhakti", role: "Primary Processing", desc: "Integrated sawmill and primary wood processing facility linked to group concession operations." },
  { name: "PT Synergy Indo Prima", role: "Group Holding", desc: "Strategic holding company coordinating group-wide operations and international partnerships." },
];

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-[var(--forest-deep)] py-24 lg:py-32 relative overflow-hidden" aria-labelledby="about-heading">
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: "radial-gradient(ellipse 70% 60% at 30% 60%, #2d5a42, transparent)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-4 hero-badge">
              About PT UDIT
            </p>
            <h1 id="about-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-tight hero-line-1">
              A Professional Timber
              <br />
              <span className="gold-shimmer">Enterprise</span> Rooted
              <br />
              in Borneo
            </h1>
            <p className="text-stone-400 text-lg leading-relaxed hero-line-2">
              PT Utama Damai Indah Timber is an established timber enterprise in East Kalimantan,
              combining deep local knowledge of Borneo's forests with internationally compliant
              trade practices to serve buyers across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32 bg-white" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimateOnScroll>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">
                Our Story
              </p>
              <h2 id="story-heading" className="text-3xl sm:text-4xl font-bold text-[var(--forest)] tracking-tight mb-6">
                From the Forests of Kelay
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  PT Utama Damai Indah Timber was established in the heart of Berau Regency,
                  East Kalimantan — a region renowned for some of the world's most valuable
                  tropical hardwood species. What began as a local timber trading operation
                  has grown into a trusted international supplier.
                </p>
                <p>
                  Our concession areas lie in Kelay District, accessible from Samarinda or
                  Balikpapan via Tanjung Redeb. A landscape of extraordinary biodiversity
                  where ulin ironwood, merbau, meranti, and other premium species have grown
                  for centuries under responsible stewardship.
                </p>
                <p>
                  As an enterprise built on long-term commitment to this land, every decision
                  reflects our dedication to the communities we work with and the international
                  buyers who trust us to supply responsibly sourced, legally verified Indonesian hardwood.
                </p>
              </div>
            </AnimateOnScroll>

            {/* Timeline */}
            <AnimateOnScroll delay={2}>
              <div className="bg-[var(--cream)] rounded-2xl p-8 border border-stone-200">
                <h3 className="font-bold text-[var(--forest)] text-lg mb-6">Our Journey</h3>
                <ol className="space-y-6" aria-label="Company milestones">
                  {milestones.map(({ year, event }, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-[var(--forest)] text-[var(--gold)] text-xs font-bold flex items-center justify-center shrink-0">
                          <TreePine size={14} aria-hidden="true" />
                        </div>
                        {i < milestones.length - 1 && (
                          <div className="w-px flex-1 bg-stone-300 mt-2" aria-hidden="true" />
                        )}
                      </div>
                      <div className="pb-6">
                        <p className="text-xs font-bold uppercase tracking-widest text-[var(--teak)] mb-1">{year}</p>
                        <p className="text-sm text-stone-600 leading-relaxed">{event}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-[var(--cream)]" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">Our Values</p>
            <h2 id="values-heading" className="text-3xl sm:text-4xl font-bold text-[var(--forest)] tracking-tight mb-4">
              How We Do Business
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
              These principles guide every aspect of our operations, from forest management to customer service.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(({ icon, title, desc }, i) => (
              <AnimateOnScroll key={title} delay={((i % 2) + 1) as 1 | 2}>
                <div className="card-glow bg-white rounded-2xl p-6 border border-stone-200 flex gap-5 h-full">
                  <div className="w-11 h-11 rounded-xl bg-[var(--forest)] text-[var(--gold)] flex items-center justify-center shrink-0">
                    {icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--forest)] mb-2">{title}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-[var(--forest)]" aria-labelledby="certs-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-3">Compliance</p>
            <h2 id="certs-heading" className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
              Certifications and Legal Standing
            </h2>
            <p className="text-stone-400 max-w-xl mx-auto leading-relaxed">
              Our certifications meet or exceed the import requirements of the EU Timber
              Regulation (EUTR), US Lacey Act, Japan Clean Wood Act, and Australian
              Illegal Logging Prohibition Act.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map(({ code, full, desc, valid }, i) => (
              <AnimateOnScroll key={code} delay={(i + 1) as 1 | 2 | 3}>
                <div className="rounded-2xl border border-white/10 overflow-hidden hover:border-[var(--gold)]/40 transition-colors h-full">
                  <div className="bg-white/8 px-6 py-5 border-b border-white/10">
                    <p className="text-3xl font-bold text-[var(--gold)]">{code}</p>
                    <p className="text-xs text-green-300 mt-0.5 font-medium">{full}</p>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-stone-400 leading-relaxed mb-4">{desc}</p>
                    <div className="flex items-start gap-2 text-xs text-green-300 bg-white/5 rounded-lg p-3">
                      <CheckCircle size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{valid}</span>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Group Companies */}
      <section className="py-24 bg-white" aria-labelledby="group-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">Our Business Group</p>
            <h2 id="group-heading" className="text-3xl sm:text-4xl font-bold text-[var(--forest)] tracking-tight mb-4">
              A Vertically Integrated Group
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto leading-relaxed">
              PT UDIT is supported by a group of established forestry and processing companies
              operating across East Kalimantan, covering every stage from forest concession
              to primary processing and export.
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
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--cream)] border-t border-stone-200" aria-labelledby="about-cta">
        <AnimateOnScroll className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="about-cta" className="text-2xl font-bold text-[var(--forest)] mb-4">
            Want to Know More About Our Operations?
          </h2>
          <p className="text-stone-600 mb-6 leading-relaxed">
            We welcome visits from prospective buyers, importers, and industry partners.
            Contact us to arrange a discussion or a site visit to our operations in East Kalimantan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--forest)] text-white font-semibold rounded-xl text-sm hover:bg-[var(--forest-light)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
            >
              Get in Touch
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-[var(--forest)] text-[var(--forest)] font-semibold rounded-xl text-sm hover:bg-[var(--forest)] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
            >
              View Our Products
            </Link>
          </div>
        </AnimateOnScroll>
      </section>
    </>
  );
}
