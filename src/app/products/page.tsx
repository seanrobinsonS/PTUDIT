import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Product Catalog – FSC Certified Tropical Hardwood Species | PT UDIT",
  description:
    "Browse PT UDIT's full catalog of FSC certified Indonesian tropical hardwoods: teak, merbau, meranti, ulin ironwood, nyatoh, and kapur. Available in sawn timber, square-edged boards, beams, and custom dimensions.",
  alternates: { canonical: "https://ptudit.com/products" },
};

interface Species {
  name: string;
  localName: string;
  latin: string;
  family: string;
  origin: string;
  color: string;
  janka: string;
  density: string;
  durability: string;
  description: string;
  applications: string[];
  grades: string[];
  availableForms: string[];
  notes?: string;
}

const species: Species[] = [
  {
    name: "Teak",
    localName: "Jati",
    latin: "Tectona grandis",
    family: "Lamiaceae",
    origin: "Java, Kalimantan, Sulawesi",
    color: "Golden to dark brown with golden lustre",
    janka: "1,070 lbf (4,740 N)",
    density: "630–720 kg/m³",
    durability: "Very Durable (Class 1)",
    description:
      "The world's most prestigious tropical hardwood. Teak's exceptional natural oil content makes it uniquely resistant to moisture, rot, insects, and marine organisms without the need for treatment. Its straight, uniform grain and stunning golden appearance have made it the benchmark of quality in luxury furniture, yacht building, and fine decking globally.",
    applications: ["Luxury furniture", "Outdoor decking", "Garden furniture", "Yacht & marine", "Flooring", "Carving"],
    grades: ["FAS (Firsts and Seconds)", "Select", "#1 Common", "Shorts"],
    availableForms: ["Sawn timber (KD & AD)", "Square-edged boards", "S4S blanks", "Beams & posts", "Decking profiles"],
    notes: "Available kiln-dried (KD) to 8–12% MC for furniture and flooring applications.",
  },
  {
    name: "Merbau",
    localName: "Merbau / Kayu Besi",
    latin: "Intsia bijuga",
    family: "Fabaceae",
    origin: "East Kalimantan, Papua",
    color: "Reddish-brown to dark chocolate, yellow deposits in pores",
    janka: "1,925 lbf (8,560 N)",
    density: "750–900 kg/m³",
    durability: "Very Durable (Class 1)",
    description:
      "One of the hardest commercial tropical species available. Merbau's interlocked grain, high density, and natural resistance to termites and decay make it exceptional for high-traffic flooring, structural beams, and heavy-duty joinery. The characteristic yellow mineral deposits are a natural feature and do not affect performance.",
    applications: ["Heavy timber flooring", "Structural beams", "Outdoor decking", "Staircases", "Door frames", "Industrial flooring"],
    grades: ["Prime", "Select", "Standard", "Economy"],
    availableForms: ["Sawn timber", "Flooring blanks", "Beams", "Decking boards", "Parquet blocks"],
    notes: "Can stain when wet due to natural tannins. Pre-treatment recommended for light-colored grout or concrete contacts.",
  },
  {
    name: "Red Meranti",
    localName: "Meranti Merah",
    latin: "Shorea spp. (heavy & light)",
    family: "Dipterocarpaceae",
    origin: "East Kalimantan, Central Kalimantan",
    color: "Light to dark red-brown, straight to interlocked grain",
    janka: "780–1,500 lbf depending on species",
    density: "400–710 kg/m³",
    durability: "Moderately Durable (Class 3–4)",
    description:
      "Indonesia's most commercially significant hardwood group, encompassing light and heavy species within the Shorea genus. Red Meranti is highly versatile — easy to saw, machine, and finish. It is widely used in plywood core and face veneers, general construction, window and door joinery, and interior panelling.",
    applications: ["Plywood (core & face)", "Joinery & windows", "Interior cladding", "Furniture substrate", "Light construction", "Packaging"],
    grades: ["Grade A", "Grade B", "Grade C"],
    availableForms: ["Sawn timber (rough)", "Dressed timber (S4S)", "Plywood veneers", "LVL", "Beams"],
  },
  {
    name: "White Meranti",
    localName: "Meranti Putih / Seraya",
    latin: "Shorea hypochra, S. bracteolata",
    family: "Dipterocarpaceae",
    origin: "Kalimantan, Sabah border regions",
    color: "Pale yellow to light grey-brown, straight grain",
    janka: "640–900 lbf",
    density: "430–590 kg/m³",
    durability: "Slightly Durable (Class 4)",
    description:
      "Lighter and easier to work than Red Meranti, White Meranti is a preferred species for interior joinery, light furniture, and mouldings. Its even texture and pale colour accept stains and paint exceptionally well, making it a popular substrate in value-engineered furniture and cabinetry.",
    applications: ["Interior joinery", "Light furniture", "Mouldings", "Cabinetry", "Shelving", "Wall panelling"],
    grades: ["Grade A", "Grade B"],
    availableForms: ["Sawn timber", "Dressed (S4S)", "Mouldings", "Finger-jointed blanks"],
  },
  {
    name: "Ulin (Ironwood)",
    localName: "Ulin / Kayu Besi Borneo",
    latin: "Eusideroxylon zwageri",
    family: "Lauraceae",
    origin: "Kalimantan (Borneo) — endemic species",
    color: "Dark brown to near-black, fine, even texture",
    janka: "3,500+ lbf",
    density: "900–1,100 kg/m³",
    durability: "Exceptionally Durable (Class 1+)",
    description:
      "Ulin is Borneo's most legendary timber — one of the densest and hardest naturally occurring woods in the world. It sinks in water. Centuries-old ulin structures remain intact in Kalimantan's traditional architecture and coastal infrastructure. Its remarkable resistance to saltwater, heat, insects, and decay makes it irreplaceable in marine, coastal, and heavy civil engineering applications.",
    applications: ["Marine piling & wharf", "Coastal infrastructure", "Bridge decking", "Heavy construction", "Traditional architecture", "Sleepers"],
    grades: ["Select", "Standard"],
    availableForms: ["Sawn timber", "Round logs (subject to quota)", "Beams & posts", "Piling poles"],
    notes: "Availability subject to harvest quota. Contact us for current stock levels and lead times.",
  },
  {
    name: "Nyatoh",
    localName: "Nyatoh",
    latin: "Palaquium & Payena spp.",
    family: "Sapotaceae",
    origin: "Kalimantan, Sumatra",
    color: "Pink to reddish-brown, even fine texture",
    janka: "750–1,100 lbf",
    density: "560–720 kg/m³",
    durability: "Moderately Durable (Class 3)",
    description:
      "A highly workable and aesthetically pleasing timber with a fine, uniform texture that finishes beautifully. Nyatoh is prized for interior joinery, furniture making, and decorative mouldings. It machines cleanly, holds nails well, and accepts both clear and pigmented finishes with excellent results.",
    applications: ["Furniture", "Interior joinery", "Mouldings", "Flooring", "Musical instruments", "Decorative panels"],
    grades: ["FAS", "Select", "#1 Common"],
    availableForms: ["Sawn timber (KD)", "Flooring strips", "Mouldings", "Panel boards"],
  },
  {
    name: "Kapur",
    localName: "Kapur",
    latin: "Dryobalanops spp.",
    family: "Dipterocarpaceae",
    origin: "East & West Kalimantan",
    color: "Light to medium red-brown, sometimes yellowish tinge",
    janka: "1,340 lbf (5,960 N)",
    density: "700–870 kg/m³",
    durability: "Durable (Class 2)",
    description:
      "Kapur is a robust and reliable structural hardwood, often compared to oak in its applications. With high density, good bending strength, and natural durability, it is a cost-effective alternative to premium species for heavy construction, sleepers, and large structural applications where appearance is secondary to performance.",
    applications: ["Heavy construction", "Railway sleepers", "Bridge components", "Structural beams", "Plywood core", "Utility furniture"],
    grades: ["Select", "Standard", "Utility"],
    availableForms: ["Sawn timber (rough & dressed)", "Beams", "Structural grades"],
  },
];

const standardSpecs = [
  { label: "Lengths", value: "1.0m – 6.0m (custom lengths available)" },
  { label: "Widths", value: "50mm – 300mm (or as specified)" },
  { label: "Thicknesses", value: "25mm – 150mm (or as specified)" },
  { label: "Moisture Content", value: "Air-dried (AD) 18–25% or Kiln-dried (KD) 8–12%" },
  { label: "Packing", value: "Bundles in 20ft & 40ft containers. Dunnage & strapping included." },
  { label: "MOQ", value: "1 × 20ft container (approx. 20 CBM)" },
  { label: "Lead Time", value: "4–8 weeks from order confirmation" },
  { label: "Documentation", value: "FSC CoC, SVLK/V-Legal, Phytosanitary Certificate, Packing List, Invoice, Bill of Lading, COO" },
];

export default function ProductsPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-[var(--forest-deep)] py-24 lg:py-32 relative overflow-hidden" aria-labelledby="products-heading">
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(ellipse 70% 60% at 70% 50%, #2d5a42, transparent)" }} aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-4 hero-badge">
              FSC Certified Product Catalog
            </p>
            <h1
              id="products-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-tight hero-line-1"
            >
              Indonesian Tropical
              <br />
              <span className="gold-shimmer">Hardwood Species</span>
            </h1>
            <p className="text-stone-400 text-lg leading-relaxed hero-line-2">
              All species are sourced from our FSC certified, SVLK verified East Kalimantan
              concessions, available in a range of dimensions and grades to meet your exact project requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Species catalog */}
      <section className="py-16 lg:py-24 bg-white" aria-labelledby="species-list">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="species-list" className="sr-only">Wood Species</h2>
          <div className="space-y-10">
            {species.map((s, i) => (
              <article
                key={s.name}
                className="card-glow rounded-2xl border border-stone-200 overflow-hidden bg-white"
                aria-labelledby={`species-${i}`}
              >
                {/* Header */}
                <div className="bg-[var(--cream)] px-6 sm:px-8 py-5 border-b border-stone-200 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3
                        id={`species-${i}`}
                        className="text-xl font-bold text-[var(--forest)]"
                      >
                        {s.name}
                      </h3>
                      <span className="text-sm text-stone-500 font-medium">({s.localName})</span>
                    </div>
                    <p className="text-sm italic text-stone-400 mt-0.5">{s.latin}</p>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 shrink-0">
                    {s.durability}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Description */}
                    <div className="lg:col-span-2 space-y-5">
                      <p className="text-stone-600 leading-relaxed">{s.description}</p>

                      {s.notes && (
                        <div className="flex gap-2.5 text-sm text-amber-700 bg-amber-50 rounded-lg p-4">
                          <Info size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{s.notes}</span>
                        </div>
                      )}

                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-2.5">
                          Applications
                        </h4>
                        <ul className="flex flex-wrap gap-2" role="list">
                          {s.applications.map((a) => (
                            <li
                              key={a}
                              className="text-xs px-2.5 py-1 rounded-full bg-[var(--forest)]/10 text-[var(--forest)] font-medium"
                            >
                              {a}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Specs sidebar */}
                    <div className="bg-[var(--cream)] rounded-xl p-5 space-y-3 border border-stone-200">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-3">
                        Technical Data
                      </h4>
                      {[
                        { k: "Origin", v: s.origin },
                        { k: "Color / Grain", v: s.color },
                        { k: "Janka Hardness", v: s.janka },
                        { k: "Density", v: s.density },
                        { k: "Family", v: s.family },
                      ].map(({ k, v }) => (
                        <dl key={k} className="flex flex-col gap-0.5">
                          <dt className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">
                            {k}
                          </dt>
                          <dd className="text-xs text-stone-700 font-medium">{v}</dd>
                        </dl>
                      ))}

                      <div className="pt-2 border-t border-stone-200">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-stone-400 mb-1.5">
                          Grades Available
                        </p>
                        <ul className="space-y-1" role="list">
                          {s.grades.map((g) => (
                            <li key={g} className="text-xs text-stone-600">
                              · {g}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2 border-t border-stone-200">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-stone-400 mb-1.5">
                          Available Forms
                        </p>
                        <ul className="space-y-1" role="list">
                          {s.availableForms.map((f) => (
                            <li key={f} className="text-xs text-stone-600">
                              · {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Standard specifications */}
      <section className="py-16 lg:py-20 bg-[var(--cream)] border-t border-stone-200" aria-labelledby="specs-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--teak)] mb-3">
              Ordering Information
            </p>
            <h2
              id="specs-heading"
              className="text-3xl font-bold text-[var(--forest)] tracking-tight"
            >
              Standard Specifications & Terms
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden max-w-3xl mx-auto">
            <dl>
              {standardSpecs.map(({ label, value }, i) => (
                <div
                  key={label}
                  className={`flex flex-col sm:flex-row sm:gap-8 px-6 py-4 ${
                    i % 2 === 0 ? "bg-white" : "bg-[var(--cream)]"
                  }`}
                >
                  <dt className="text-xs font-bold uppercase tracking-widest text-stone-400 sm:w-40 shrink-0 mb-1 sm:mb-0">
                    {label}
                  </dt>
                  <dd className="text-sm text-stone-700">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[var(--forest)]" aria-labelledby="products-cta">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="products-cta" className="text-3xl font-bold text-white mb-4 tracking-tight">
            Need Custom Dimensions or a Species Not Listed?
          </h2>
          <p className="text-stone-300 mb-8 leading-relaxed">
            We offer custom cutting, drying, and preparation services. Contact us with your
            specifications and we'll confirm availability and pricing within 48 hours.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--forest)] font-bold rounded-lg transition-colors text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-[var(--forest)]"
          >
            Send an Inquiry
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
