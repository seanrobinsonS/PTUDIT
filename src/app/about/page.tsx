import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Leaf, Users, Globe, ArrowRight, TreePine } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us – PT UDIT | Indonesian Timber Company Since Kalimantan",
  description:
    "Learn about PT Utama Damai Indah Timber — our history in East Kalimantan, our commitment to sustainable forest management, and our SVLK and PHPL certifications for responsible global timber trade.",
  alternates: { canonical: "https://ptudit.com/about" },
};

const values = [
  {
    icon: <Leaf size={20} aria-hidden="true" />,
    title: "Sustainability First",
    desc: "We manage our forest concessions under the PHPL framework, ensuring that every cubic meter harvested is done within sustainable yield limits — preserving Borneo's biodiversity for future generations.",
  },
  {
    icon: <CheckCircle size={20} aria-hidden="true" />,
    title: "Legal Compliance",
    desc: "All our timber carries SVLK verification (V-Legal mark), Indonesia's mandatory timber legality assurance system. We provide complete chain-of-custody documentation for every shipment.",
  },
  {
    icon: <Users size={20} aria-hidden="true" />,
    title: "Community Partnership",
    desc: "Our operations support local communities in Kelay District, Berau Regency, through employment, infrastructure development, and collaboration with indigenous forest communities.",
  },
  {
    icon: <Globe size={20} aria-hidden="true" />,
    title: "International Standards",
    desc: "We supply global markets in Asia, Europe, the Middle East, and the Americas — adapting to each region's import requirements, phytosanitary standards, and documentation needs.",
  },
];

const certifications = [
  {
    code: "SVLK",
    full: "Sistem Verifikasi Legalitas Kayu",
    desc: "Indonesia's mandatory Timber Legality Verification System. Ensures all timber is legally harvested and meets national and international trade regulations including EUTR and US Lacey Act.",
    valid: "Mandatory for all Indonesian timber exporters",
  },
  {
    code: "PHPL",
    full: "Pengelolaan Hutan Produksi Lestari",
    desc: "Sustainable Production Forest Management certification. Audited annually by accredited third-party bodies to ensure ecological, social, and economic sustainability of our forest concession.",
    valid: "5-year certificate with annual surveillance audits",
  },
  {
    code: "V-Legal",
    full: "V-Legal Export Mark",
    desc: "The export verification mark issued under SVLK for all timber products and processed wood exported from Indonesia. Recognized by the EU Timber Regulation (EUTR) as a Voluntary Partnership Agreement (VPA).",
    valid: "Present on all our export documents",
  },
];

const milestones = [
  { year: "Est.", event: "Company founded in East Kalimantan by the Utama Damai family as a local timber trading operation in Berau Regency." },
  { year: "Growth", event: "Expanded concession areas in Kelay District, establishing direct supply chains from natural forest to international ports." },
  { year: "Certified", event: "Achieved full SVLK certification and PHPL accreditation, opening direct access to regulated markets in the EU, USA, Japan, and Australia." },
  { year: "Today", event: "Serving 30+ countries with a full product range of tropical hardwoods, backed by complete legal documentation and global logistics capabilities." },
];

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-[var(--forest)] py-20 lg:py-28" aria-labelledby="about-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-300 mb-4">
              About PT UDIT
            </p>
            <h1
              id="about-heading"
              className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6 leading-tight"
            >
              A Family Legacy in
              <br />
              Borneo Timber
            </h1>
            <p className="text-stone-300 text-lg leading-relaxed">
              PT Utama Damai Indah Timber is a family-founded timber enterprise rooted in
              East Kalimantan. We combine deep local knowledge of Borneo's forests with
              internationally compliant trade practices to serve buyers across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28 bg-white" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">
                Our Story
              </p>
              <h2
                id="story-heading"
                className="text-3xl sm:text-4xl font-bold text-[var(--forest)] tracking-tight mb-6"
              >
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
                  Balikpapan via Tanjung Redeb — a landscape of extraordinary biodiversity where
                  ulin ironwood, merbau, meranti, and other premium species have grown for
                  centuries.
                </p>
                <p>
                  As a family-owned company, every decision reflects our long-term commitment
                  to this land, its communities, and the international buyers who trust us to
                  supply responsibly sourced, legally verified Indonesian hardwood.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-[var(--cream)] rounded-2xl p-8 border border-stone-200">
              <h3 className="font-bold text-[var(--forest)] text-lg mb-6">Our Journey</h3>
              <ol className="space-y-6" aria-label="Company milestones">
                {milestones.map(({ year, event }, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-[var(--forest)] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        <TreePine size={14} aria-hidden="true" />
                      </div>
                      {i < milestones.length - 1 && (
                        <div className="w-px flex-1 bg-stone-300 mt-2" aria-hidden="true" />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className="text-xs font-bold uppercase tracking-widest text-[var(--teak)] mb-1">
                        {year}
                      </p>
                      <p className="text-sm text-stone-600 leading-relaxed">{event}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-[var(--cream)]" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">
              Our Values
            </p>
            <h2
              id="values-heading"
              className="text-3xl sm:text-4xl font-bold text-[var(--forest)] tracking-tight mb-4"
            >
              How We Do Business
            </h2>
            <p className="text-stone-600 max-w-xl mx-auto leading-relaxed">
              These principles guide every aspect of our operations — from forest management to
              customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-6 border border-stone-200 flex gap-5"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--forest)] text-white flex items-center justify-center shrink-0">
                  {icon}
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--forest)] mb-2">{title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 lg:py-28 bg-white" aria-labelledby="certs-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">
              Compliance
            </p>
            <h2
              id="certs-heading"
              className="text-3xl sm:text-4xl font-bold text-[var(--forest)] tracking-tight mb-4"
            >
              Certifications & Legal Standing
            </h2>
            <p className="text-stone-600 max-w-xl mx-auto leading-relaxed">
              Our certifications meet or exceed the import requirements of the EU Timber
              Regulation (EUTR), US Lacey Act, Japan's Clean Wood Act, and Australian
              Illegal Logging Prohibition Act.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map(({ code, full, desc, valid }) => (
              <div
                key={code}
                className="rounded-xl border border-stone-200 overflow-hidden hover:border-[var(--forest)]/40 hover:shadow-sm transition-all"
              >
                <div className="bg-[var(--forest)] px-6 py-4">
                  <p className="text-2xl font-bold text-[var(--gold-light)]">{code}</p>
                  <p className="text-xs text-green-300 mt-0.5">{full}</p>
                </div>
                <div className="p-6">
                  <p className="text-sm text-stone-600 leading-relaxed mb-4">{desc}</p>
                  <div className="flex items-start gap-2 text-xs text-green-700 bg-green-50 rounded-lg p-3">
                    <CheckCircle size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{valid}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[var(--cream)] border-t border-stone-200" aria-labelledby="about-cta">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="about-cta" className="text-2xl font-bold text-[var(--forest)] mb-4">
            Want to Know More About Our Operations?
          </h2>
          <p className="text-stone-600 mb-6 leading-relaxed">
            We welcome visits from prospective buyers, importers, and industry partners.
            Contact us to arrange a discussion or a site visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--forest)] text-white font-semibold rounded-lg text-sm hover:bg-[var(--forest-light)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
            >
              Get in Touch
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[var(--forest)] text-[var(--forest)] font-semibold rounded-lg text-sm hover:bg-[var(--forest)] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)]"
            >
              View Our Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
