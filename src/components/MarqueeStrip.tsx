export default function MarqueeStrip() {
  const marqueeItems = [
    'Private Swimming Pool',
    'Mango Orchards',
    'Bonfire Nights',
    'Snooker Under the Stars',
    '90 Min from Mumbai',
    '3 BHK AC Stay',
    'Open BBQ Grill',
    'Camping Tents',
    'Rain Dance',
    "Karjat's Best Kept Secret",
    'Full Property to Yourself',
  ];

  return (
    <div
      id="marquee-strip"
      className="bg-[var(--forest-deep)] py-4 overflow-hidden border-y border-[var(--forest)] flex items-center select-none"
    >
      {/* Container holding double lists to support infinite scrolling smoothly */}
      <div className="flex w-full relative">
        <div className="animate-marquee flex items-center gap-12 text-white">
          {/* List 1 */}
          {marqueeItems.map((item, idx) => (
            <div key={`m1-${idx}`} className="flex items-center gap-12 flex-shrink-0">
              <span className="font-sans text-xs font-semibold uppercase tracking-[3px]">
                {item}
              </span>
              <span className="text-[var(--gold)] text-sm">✦</span>
            </div>
          ))}

          {/* List 2 (exact duplicate for infinite container sizing) */}
          {marqueeItems.map((item, idx) => (
            <div key={`m2-${idx}`} className="flex items-center gap-12 flex-shrink-0">
              <span className="font-sans text-xs font-semibold uppercase tracking-[3px]">
                {item}
              </span>
              <span className="text-[var(--gold)] text-sm">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
