const items = [
  "FSC® Certified",
  "SVLK Verified",
  "PHPL Certified",
  "PT Gunung Gajah Abadi",
  "PT Agung Sejahtra Bhakti",
  "PT Synergy Indo Prima",
  "PT Karya Lestari",
  "East Kalimantan, Borneo",
  "V-Legal Export Mark",
  "49,000+ Ha Managed Forest",
  "30+ Export Destinations",
];

export default function MarqueeBar() {
  const doubled = [...items, ...items];
  return (
    <div className="bg-[var(--forest-deep)] py-3 overflow-hidden" aria-hidden="true">
      <div className="flex marquee-track whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 mx-6 text-xs font-semibold uppercase tracking-widest text-stone-400">
            <span className="w-1 h-1 rounded-full bg-[var(--gold)] inline-block shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
