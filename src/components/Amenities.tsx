import { AMENITIES_DATA } from '../data';

export default function Amenities() {
  return (
    <section
      id="amenities"
      className="py-24 bg-[var(--cream)] border-b border-[var(--border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto fade-up delay-100">
          <span className="font-sans text-[10px] md:text-[11px] font-semibold tracking-[3px] uppercase text-[var(--sage)] mb-4 inline-block">
            THE EXPERIENCE
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--forest-deep)] tracking-tight leading-tight mb-4">
            Everything You Need.<br />Nothing You Don't.
          </h2>
          <p className="font-sans text-light text-sm md:text-base text-[var(--text-secondary)]">
            Every element here is custom-crafted to offer unmatched relaxation. Immerse yourself in our private spaces, designed for comfort and absolute fun.
          </p>
        </div>

        {/* Bento Board Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 lg:auto-rows-[minmax(180px,auto)] fade-up delay-200"
          id="bento-board"
        >
          {AMENITIES_DATA.map((amenity) => {
            // Grid area assignments based on amenity ID
            let gridClasses = "lg:col-span-2";

            if (amenity.id === 'pool') {
              gridClasses = "lg:col-span-3 lg:col-start-1 lg:col-end-4";
            } else if (amenity.id === 'bedrooms') {
              gridClasses = "lg:col-span-3 lg:col-start-4 lg:col-end-7";
            } else if (amenity.id === 'bbq') {
              gridClasses = "lg:col-span-2";
            } else if (amenity.id === 'snooker') {
              gridClasses = "lg:col-span-2";
            } else if (amenity.id === 'sound') {
              gridClasses = "lg:col-span-2";
            } else if (amenity.id === 'garden') {
              gridClasses = "lg:col-span-3 lg:col-start-1 lg:col-end-4";
            } else if (amenity.id === 'camping') {
              gridClasses = "lg:col-span-2";
            } else if (amenity.id === 'kitchen') {
              gridClasses = "lg:col-span-1";
            } else if (amenity.id === 'smart-tv') {
              gridClasses = "md:col-span-2 md:max-w-[calc(50%-10px)] md:mx-auto md:w-full lg:col-span-2 lg:col-start-3 lg:max-w-none lg:mx-0";
            }

            const hasImage = !!amenity.image;
            const containerBgClass = hasImage 
              ? "bg-stone-900 text-white" 
              : "bg-[var(--forest-deep)] text-white";

            return (
              <div
                key={amenity.id}
                className={`rounded-2xl min-h-[240px] transition-all duration-300 relative overflow-hidden group shadow-md hover:shadow-xl ${gridClasses} ${containerBgClass}`}
                id={`bento-card-${amenity.id}`}
              >
                {hasImage && (
                  <>
                    <img
                      src={amenity.image}
                      alt={amenity.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      id={`bento-card-img-${amenity.id}`}
                    />
                    <div
                      className={`absolute inset-0 transition-colors duration-300 z-10 ${
                        amenity.isDark
                          ? "bg-gradient-to-t from-[rgba(10,30,10,0.88)] via-[rgba(10,30,10,0.50)] to-[rgba(10,30,10,0.10)] group-hover:from-[rgba(10,30,10,0.92)] group-hover:via-[rgba(10,30,10,0.55)]"
                          : "bg-gradient-to-t from-[rgba(0,0,0,0.80)] via-[rgba(0,0,0,0.40)] to-[rgba(0,0,0,0.05)] group-hover:from-[rgba(0,0,0,0.85)] group-hover:via-[rgba(0,0,0,0.45)]"
                      }`}
                    />
                  </>
                )}

                {/* All content moves to the bottom above the gradient */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 flex flex-col items-start">

                  {/* Title */}
                  <h3 
                    className="font-display text-xl md:text-2xl font-semibold text-white tracking-normal mb-1.5"
                    style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}
                    id={`bento-title-${amenity.id}`}
                  >
                    {amenity.title}
                  </h3>

                  {/* Description */}
                  <p 
                    className="font-sans text-sm text-white/85 font-light leading-relaxed"
                    id={`bento-desc-${amenity.id}`}
                  >
                    {amenity.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
