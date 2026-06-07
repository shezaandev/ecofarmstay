import { Star, Trees } from 'lucide-react';

interface HeroProps {
  onReserveClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onReserveClick, onExploreClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="min-h-screen bg-[var(--cream)] pt-28 pb-16 md:py-0 flex items-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column Text (55% or lg:col-span-7) */}
        <div className="lg:col-span-7 flex flex-col justify-center h-full fade-up delay-100 pr-0 lg:pr-8">
          
          {/* Eyebrow Label with divider line */}
          <div className="flex items-center gap-4 mb-6">
            <span className="font-sans text-[10px] md:text-[11px] font-semibold tracking-[3px] uppercase text-[var(--sage)]">
              KARJAT · MAHARASHTRA · PRIVATE RETREAT
            </span>
            <span className="h-[1px] w-12 bg-[var(--sage-light)] inline-block"></span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display italic text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-light text-[var(--forest-deep)] tracking-tight leading-[1.05] mb-6">
            Where the City Ends,<br />
            <span className="text-[var(--gold)] font-medium">Nature Begins.</span>
          </h1>

          {/* Subtext description */}
          <p className="font-sans text-light text-base md:text-lg text-[var(--text-secondary)] max-w-lg leading-relaxed mb-8">
            Tucked into the Sahyadri foothills, just 7 km from Karjat — VSK Eco Forest Farm is a private 3-acre world of mango groves, a glowing pool, bonfire nights, and the kind of quiet you forgot existed.
          </p>

          {/* Interactive Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12 sm:mb-16">
            <button
              onClick={onReserveClick}
              className="font-sans font-medium text-xs md:text-sm tracking-wider uppercase text-white bg-[var(--forest-deep)] hover:bg-[var(--forest)] active:scale-98 transition-all duration-300 py-4 px-8 rounded-full shadow-lg hover:shadow-xl cursor-pointer"
              id="hero-reserve-btn"
            >
              Reserve Your Dates
            </button>
            <button
              onClick={onExploreClick}
              className="font-sans font-medium text-xs md:text-sm tracking-wider uppercase text-[var(--forest-deep)] hover:bg-[rgba(42,77,20,0.05)] border-1.5 border-[var(--forest-deep)] active:scale-98 transition-all duration-300 py-4 px-8 rounded-full text-center cursor-pointer"
              id="hero-explore-btn"
            >
              Explore Property →
            </button>
          </div>

          {/* Aesthetic Highlights Row */}
          <div className="border-t border-[var(--border)] pt-8" id="hero-stats-row">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              
              <div className="flex flex-col gap-1 pr-4 border-r border-[var(--border-light)]">
                <span className="font-display font-medium text-xl md:text-2xl text-[var(--forest-deep)]">
                  3 Acres
                </span>
                <span className="font-sans text-[10px] tracking-wider uppercase text-[var(--text-muted)]">
                  Private Estate
                </span>
              </div>

              <div className="flex flex-col gap-1 sm:px-4 sm:border-r border-[var(--border-light)]">
                <span className="font-display font-medium text-xl md:text-2xl text-[var(--forest-deep)]">
                  25 Guests
                </span>
                <span className="font-sans text-[10px] tracking-wider uppercase text-[var(--text-muted)]">
                  Max Capacity
                </span>
              </div>

              <div className="flex flex-col gap-1 sm:px-4 border-r border-[var(--border-light)]">
                <span className="font-display font-medium text-xl md:text-2xl text-[var(--forest-deep)]">
                  Glowing
                </span>
                <span className="font-sans text-[10px] tracking-wider uppercase text-[var(--text-muted)]">
                  Private Pool
                </span>
              </div>

              <div className="flex flex-col gap-1 sm:pl-4">
                <span className="font-display font-medium text-xl md:text-2xl text-[var(--forest-deep)]">
                  7 km
                </span>
                <span className="font-sans text-[10px] tracking-wider uppercase text-[var(--text-muted)]">
                  Karjat Station
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column Visual (45% or lg:col-span-5) */}
        <div className="lg:col-span-5 relative w-full h-[55vh] md:h-[70vh] lg:h-[85vh] flex items-center justify-center fade-up delay-200">
          
          {/* Main Visual Image Container */}
          <div className="w-full h-full rounded-[32px] overflow-hidden shadow-2xl relative border border-[var(--border)] group">
            {/* High-quality nature villa photo representing VSK Eco Forest Farm */}
            <img
              src="/images/hero-banner.jpg"
              alt="VSK Eco Forest Farm - Luxury Villa Outdoors"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms] ease-out-expo"
              referrerPolicy="no-referrer"
              id="hero-visual-img"
            />
          </div>

          {/* Floating Pill Top Right */}
          <div className="absolute -top-4 -right-4 bg-[var(--forest-deep)] text-white font-sans text-[10px] md:text-[11px] font-medium py-2.5 px-5 rounded-full shadow-lg flex items-center gap-1.5 animate-bounce-slow" id="hero-floating-pill">
            <Trees className="w-3.5 h-3.5 text-[var(--sage-light)]" />
            <span>🌿 Available This Weekend</span>
          </div>

          {/* Floating Review Card Bottom Left */}
          <div className="absolute bottom-6 -left-6 bg-white border border-[var(--border)] rounded-2xl p-5 shadow-[0_12px_40px_rgba(0,0,0,0.12)] flex items-start gap-4 max-w-sm z-15" id="hero-floating-review">
            <div className="flex -space-x-2 mt-1">
              <span className="w-8 h-8 rounded-full bg-[var(--cream)] border-2 border-white flex items-center justify-center font-bold text-[10px] text-[var(--forest-deep)]">
                RM
              </span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-[var(--gold)] mb-1">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="text-xs font-semibold text-[var(--text-primary)] ml-1">4.9 · "Best villa trip ever"</span>
              </div>
              <span className="font-sans text-[10px] text-[var(--text-muted)] font-semibold mt-1">
                — Recent Guest
              </span>
            </div>
          </div>

          {/* Floating Bento Overlay Bottom Right */}
          <div className="absolute -bottom-10 -right-6 w-[260px] sm:w-[310px] hidden sm:grid grid-cols-2 gap-3 z-20 pointer-events-none" id="hero-bento-overlay">
            <div className="bg-white p-3.5 sm:p-4 rounded-[18px] border border-[var(--border)] shadow-[0_12px_32px_rgba(0,0,0,0.06)] backdrop-blur-md">
              <h4 className="font-display italic text-xs sm:text-sm font-semibold text-[var(--forest-deep)] mb-1">
                3 BHK AC
              </h4>
              <p className="font-sans text-[10px] sm:text-[11px] text-[var(--text-secondary)] leading-tight font-light">
                Cool and spacious suite
              </p>
            </div>
            <div className="bg-white p-3.5 sm:p-4 rounded-[18px] border border-[var(--border)] shadow-[0_12px_32px_rgba(0,0,0,0.06)] backdrop-blur-md">
              <h4 className="font-display italic text-xs sm:text-sm font-semibold text-[var(--forest-deep)] mb-1">
                Snooker
              </h4>
              <p className="font-sans text-[10px] sm:text-[11px] text-[var(--text-secondary)] leading-tight font-light">
                Open-roof lounge
              </p>
            </div>
            <div className="col-span-2 bg-[var(--forest-deep)] text-white p-4.5 rounded-[18px] border border-[rgba(255,255,255,0.08)] shadow-[0_15px_35px_rgba(27,51,16,0.15)]">
              <h4 className="font-display italic text-xs sm:text-sm font-semibold text-[var(--gold-light)] mb-1">
                Mango Orchards
              </h4>
              <p className="font-sans text-[10px] sm:text-[11px] text-emerald-50/70 leading-normal font-light">
                Harvest seasons are truly magical here.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
