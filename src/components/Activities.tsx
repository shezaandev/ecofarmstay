import { useRef } from 'react';
import { ACTIVITIES_DATA } from '../data';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Activities() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -240, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 240, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="activities"
      className="py-24 bg-[var(--cream)] border-b border-[var(--border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Main Editorial Layout Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          
          {/* Left 40% Column (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full fade-up delay-100 lg:sticky lg:top-28">
            <div>
              {/* Eyebrow Label */}
              <span className="font-sans text-[10px] md:text-[11px] font-semibold tracking-[3px] uppercase text-[var(--sage)] mb-4 inline-block">
                ACTIVITIES & RECREATIONAL LAWNS
              </span>

              {/* Headline */}
              <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--forest-deep)] tracking-tight leading-tight mb-5">
                Days Full of Life.
              </h2>

              {/* Cormorant Editorial Subtext */}
              <p className="font-editorial italic text-lg md:text-xl text-[var(--gold)] mb-6">
                Nights Full of Stories.
              </p>

              {/* Body explanation */}
              <p className="font-sans text-light text-base text-[var(--text-secondary)] leading-relaxed mb-8">
                At VSK, your day is as tranquil or active as you make it. Unwind peacefully by setting up comfortable picnic spreads under our ancient mango canopy, compete in tournament-grade snooker matches, or host lively barbecues by the glows of the open-air pavilion. 
              </p>
            </div>

            {/* Tall Image Placeholder */}
            <div className="w-full h-[320px] sm:h-[400px] rounded-[24px] overflow-hidden border border-[var(--border)] shadow-md relative group">
              <img
                src="/images/activities-bonfire.jpg"
                alt="Late bonfire gather at VSK Eco Forest Farm"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms]"
                referrerPolicy="no-referrer"
                id="activities-left-img"
              />
              <div className="absolute bottom-6 left-6 z-20 text-white drop-shadow-[0_4px_6px_rgba(0,0,0,0.8)]">
                <span className="font-sans text-[9px] uppercase tracking-wider font-bold text-[var(--gold-light)] block mb-1">
                  ESTATE NIGHTS
                </span>
                <span className="font-display italic text-lg text-white">
                  Sparking warmth beside the bonfire
                </span>
              </div>
            </div>
          </div>

          {/* Right 60% Column (lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col justify-center fade-up delay-200">
            
            {/* Header for Scroll Carousel with buttons */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex flex-col">
                <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--forest-deep)]">
                  Explore Recreation Modes
                </span>
                <span className="font-sans text-[11px] text-[var(--text-muted)]">
                  Swipe horizontally to view all activities
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={scrollLeft}
                  className="p-2 border border-[var(--border)] bg-white hover:bg-[var(--border-light)] text-[var(--forest-deep)] rounded-full transition-colors cursor-pointer"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={scrollRight}
                  className="p-2 border border-[var(--border)] bg-white hover:bg-[var(--border-light)] text-[var(--forest-deep)] rounded-full transition-colors cursor-pointer"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Horizontal Scroll Row of Cards */}
            <div
              ref={scrollContainerRef}
              className="flex items-stretch gap-5 overflow-x-auto hide-scrollbar scroll-smooth pb-6 mb-12 -mx-6 px-6 lg:mx-0 lg:px-0"
              id="activities-scroller"
            >
              {ACTIVITIES_DATA.map((activity, index) => {
                const tilts = ['rotate-[-2deg]', 'rotate-[1.5deg]', 'rotate-[-1deg]', 'rotate-[2deg]'];
                const tiltClass = tilts[index % tilts.length];
                const pinColors = ['bg-[#C4943A]', 'bg-[#C0392B]', 'bg-[#5C7A3A]'];
                const pinColorClass = pinColors[index % pinColors.length];
                
                return (
                  <div
                    key={activity.id}
                    className={`w-[200px] flex-shrink-0 bg-[#FDFAF5] border border-[rgba(0,0,0,0.06)] rounded-2xl p-5 shadow-[2px_6px_20px_rgba(0,0,0,0.13)] hover:shadow-[4px_14px_36px_rgba(0,0,0,0.20)] hover:-translate-y-3 ${tiltClass} hover:rotate-[0deg] transition-all duration-300 ease-out flex flex-col justify-between group relative`}
                    id={`activity-card-${activity.id}`}
                  >
                    {/* Pin element at top center of card */}
                    <div className={`absolute top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full shadow-md ${pinColorClass} z-30`} />

                    <div>
                      {/* Visual miniature wrapper with p-2 white padding */}
                      <div className="w-full h-24 bg-white p-2 rounded-xl border border-[rgba(0,0,0,0.06)] overflow-hidden mb-5 relative">
                        <img
                          src={activity.image}
                          alt={activity.name}
                          className="w-full h-full object-cover rounded-lg"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center text-sm shadow-sm z-20">
                          {activity.icon}
                        </div>
                      </div>

                      {/* Activity Title */}
                      <h3 className="font-display text-lg font-medium text-[var(--forest-deep)] mb-2">
                        {activity.name}
                      </h3>
                    </div>

                    {/* Tagline */}
                    <p className="font-sans text-[12px] font-light text-[var(--text-secondary)] leading-relaxed">
                      {activity.tagline}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Below the Carousel: Full-width tall image banner with white overlay */}
            <div className="w-full h-[320px] rounded-[24px] overflow-hidden border border-[var(--border)] shadow-xl relative flex items-center justify-center group">
              {/* Subtle neutral dark overlay for text contrast */}
              <div className="absolute inset-0 bg-black/25 z-10 transition-opacity duration-500 group-hover:opacity-30"></div>
              
              {/* Background lush garden photo */}
              <img
                src="/images/activities-banner.jpg"
                alt="VSK Eco Forest Farm Estate Vista"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-[2000ms]"
                referrerPolicy="no-referrer"
                id="activities-banner-img"
              />

              {/* Centered white text overlay */}
              <div className="text-center z-20 px-6 max-w-lg drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]">
                <span className="font-sans text-[10px] tracking-[4px] uppercase font-bold text-[var(--gold-light)] mb-3 block">
                  CATERED CELEBRATIONS
                </span>
                <p className="font-display italic text-2xl sm:text-3xl text-white leading-normal">
                  Perfect for families, friends, corporates & couples.
                </p>
                <div className="h-[2px] w-12 bg-[var(--gold)] mx-auto mt-6"></div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
