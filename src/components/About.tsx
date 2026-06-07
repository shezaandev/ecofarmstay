import { Trees, Shield, Compass, CalendarRange } from 'lucide-react';

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[var(--warm-white)] border-b border-[var(--border-light)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* Left Column - Stacked Overlapping Image Collage (Lg: col-span-5) */}
          <div className="lg:col-span-5 relative flex items-center justify-center p-6 lg:p-0 min-h-[500px] sm:min-h-[600px] fade-up delay-100">
            {/* Background decorative soft blob shape */}
            <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-[var(--cream)] opacity-50 blur-3xl pointer-events-none"></div>

            {/* Tall Portrait Main Image (Back) */}
            <div className="absolute w-[65%] h-[400px] sm:h-[480px] left-2 md:left-4 top-0 rounded-[28px] overflow-hidden shadow-xl border border-[var(--border)] group">
              <img
                src="/images/about-tall.jpg"
                alt="Mango Trees and Grass Lawns"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1500ms]"
                referrerPolicy="no-referrer"
                id="about-img-tall"
              />
            </div>

            {/* Small Landscape Image (Front Offset) */}
            <div className="absolute w-[55%] h-[200px] sm:h-[240px] right-2 md:right-4 bottom-8 rounded-[24px] overflow-hidden shadow-2xl border border-[var(--border)] group z-10 animate-float">
              <img
                src="/images/about-swing.jpg"
                alt="Wooden swing platform on garden"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1500ms]"
                referrerPolicy="no-referrer"
                id="about-img-landscape"
              />
            </div>

            {/* Floating Cream Card (Overlap Card) */}
            <div className="absolute left-[38%] top-[55%] transform -translate-x-[50%] -translate-y-[50%] bg-[rgba(248,245,239,0.95)] backdrop-blur-md rounded-2xl p-5 md:p-6 shadow-xl border border-[var(--border)] z-20 max-w-[200px] text-center" id="about-overlap-card">
              <Trees className="w-8 h-8 text-[var(--sage)] mx-auto mb-2" />
              <p className="font-display italic text-lg text-[var(--forest-deep)] leading-tight mb-1">
                3 Acres
              </p>
              <p className="font-sans text-[10px] uppercase font-semibold tracking-wider text-[var(--text-secondary)]">
                Of Pure Nature
              </p>
            </div>
          </div>

          {/* Right Column - Editorial Information (Lg: col-span-7) */}
          <div className="lg:col-span-7 lg:pl-12 flex flex-col justify-center fade-up delay-200">
            {/* Subsection Eyebrow */}
            <span className="font-sans text-[10px] md:text-[11px] font-semibold tracking-[3px] uppercase text-[var(--sage)] mb-4 inline-block">
              THE PROPERTY
            </span>

            {/* Section Main Heading */}
            <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight text-[var(--forest-deep)] leading-[1.15] mb-8">
              Your Own Private Corner of the Wild
            </h2>

            {/* Pull Quote Editorial Font Cormorant */}
            <div className="border-l-[3px] border-[var(--gold-light)] pl-6 mb-8">
              <p className="font-editorial italic text-xl md:text-2xl text-[var(--gold)] leading-relaxed">
                Step in, and the city disappears.
              </p>
            </div>

            {/* Context Paragraphs */}
            <div className="font-sans text-light text-base text-[var(--text-secondary)] mb-8 space-y-4">
              <p>
                This isn't a resort. There are no strangers, no check-in queues, no shared spaces. Just 3 acres of private land — entirely yours.
              </p>
              <p>
                Wander through mango, coconut, and chiku orchards. Swim at midnight. Light a bonfire and let the evening run long. VSK Eco Forest Farm is the kind of place that makes you wonder why you don't do this more often.
              </p>
            </div>

            {/* Feature Tags List */}
            <div className="flex flex-wrap gap-3" id="about-features-list">
              <div className="flex items-center gap-2 bg-[var(--cream)] border border-[var(--border-light)] hover:border-[var(--sage-light)] transition-all py-2.5 px-5 rounded-full">
                <span className="text-sm">🌳</span>
                <span className="font-sans text-xs font-medium text-[var(--text-primary)]">Fruit Orchards</span>
              </div>
              <div className="flex items-center gap-2 bg-[var(--cream)] border border-[var(--border-light)] hover:border-[var(--sage-light)] transition-all py-2.5 px-5 rounded-full">
                <span className="text-sm">🏡</span>
                <span className="font-sans text-xs font-medium text-[var(--text-primary)]">3 BHK AC Suite</span>
              </div>
              <div className="flex items-center gap-2 bg-[var(--cream)] border border-[var(--border-light)] hover:border-[var(--sage-light)] transition-all py-2.5 px-5 rounded-full">
                <span className="text-sm">⛺</span>
                <span className="font-sans text-xs font-medium text-[var(--text-primary)]">Star Camping</span>
              </div>
              <div className="flex items-center gap-2 bg-[var(--cream)] border border-[var(--border-light)] hover:border-[var(--sage-light)] transition-all py-2.5 px-5 rounded-full">
                <span className="text-sm">🎱</span>
                <span className="font-sans text-xs font-medium text-[var(--text-primary)]">Snooker Arena</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
