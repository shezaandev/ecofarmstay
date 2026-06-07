import { MapPin, Phone, Train, Car, CheckCircle2, Navigation } from 'lucide-react';

export default function Location() {
  const directionsUrl = "https://maps.google.com/?q=Barne+Village,+Karjat,+Maharashtra";
  const whatsappUrl = "https://wa.me/918080180149?text=Hi%2C%20I%27m%20interested%20in%20booking%20VSK%20Eco%20Forest%20Farm.%20Could%20you%20please%20share%20availability%20and%20pricing%20details%3F";

  return (
    <section
      id="location"
      className="py-24 md:py-32 bg-[var(--warm-white)] border-b border-[var(--border-light)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Route Analytics (lg:col-span-6) */}
          <div className="lg:col-span-6 flex flex-col justify-center fade-up delay-100">
            {/* Eyebrow Label */}
            <span className="font-sans text-[10px] md:text-[11px] font-semibold tracking-[3px] uppercase text-[var(--sage)] mb-4 inline-block">
              ESTATE COORDINATES
            </span>

            {/* Headline */}
            <h2 className="font-display text-3xl sm:text-4xl font-light text-[var(--forest-deep)] tracking-tight leading-tight mb-6">
              Easy to Reach. Hard to Leave.
            </h2>

            {/* Location body text */}
            <p className="font-sans text-light text-base text-[var(--text-secondary)] leading-relaxed mb-8">
              Just 7 km from Karjat Railway Station — about 90 minutes from Mumbai and 2 hours from Pune. Close enough for a weekend. Far enough to feel like you've actually gone somewhere.
            </p>

            {/* Transport Checklist info cards */}
            <div className="space-y-6 mb-10" id="location-checklist">
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--cream)] border border-[var(--border-light)] flex items-center justify-center text-[var(--sage)] flex-shrink-0 mt-1">
                  <MapPin className="w-5 h-5 text-[var(--sage)]" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wide mb-1">
                    Retreat Address
                  </h4>
                  <p className="font-sans text-sm text-[var(--text-secondary)]">
                    Barne Village, Karjat, Maharashtra — India. Locked deep inside private gated woodlands.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--cream)] border border-[var(--border-light)] flex items-center justify-center text-[var(--sage)] flex-shrink-0 mt-1">
                  <Train className="w-5 h-5 text-[var(--sage)]" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wide mb-1">
                    By Railway
                  </h4>
                  <p className="font-sans text-sm text-[var(--text-secondary)]">
                    Just 7 km from Karjat Central Railway Station (~15 minute scenic countryside drive).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--cream)] border border-[var(--border-light)] flex items-center justify-center text-[var(--sage)] flex-shrink-0 mt-1">
                  <Car className="w-5 h-5 text-[var(--sage)]" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wide mb-1">
                    By Road/Highway
                  </h4>
                  <p className="font-sans text-sm text-[var(--text-secondary)]">
                    ~90 minutes drive from downtown Mumbai and ~2 hours drive from central Pune via express routes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--cream)] border border-[var(--border-light)] flex items-center justify-center text-[var(--sage)] flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5 text-[var(--sage)]" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wide mb-1">
                    Transit Availability
                  </h4>
                  <p className="font-sans text-sm text-[var(--text-secondary)]">
                    Reliable local network of on-call cabs, taxi services, and auto rickshaws directly serving the station gateway.
                  </p>
                </div>
              </div>

            </div>

            {/* Actions Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="font-sans font-semibold text-xs sm:text-sm tracking-wider uppercase text-white bg-[var(--forest-deep)] hover:bg-[var(--forest)] active:scale-98 transition-all duration-300 py-3.5 px-8 rounded-full text-center flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer"
                id="get-directions-btn"
              >
                <Navigation className="w-4 h-4" /> Get Directions Map
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="font-sans font-semibold text-xs sm:text-sm tracking-wider uppercase text-white bg-[#25D366] hover:bg-[#20ba56] active:scale-98 transition-all duration-300 py-3.5 px-8 rounded-full text-center flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer"
                id="location-whatsapp-btn"
              >
                {/* Custom WhatsApp Icon SVG */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c6.541 0 12.016 5.234 12.017 11.884 0 6.65-5.395 11.988-12.012 11.988-2.001-.001-3.959-.502-5.709-1.451L0 24zm6.59-4.846c1.6.95 3.1 1.45 4.8 1.45 5.5 0 10-4.5 10-10S16.9.6 11.4.6 1.4 5.1 1.4 10.6c0 1.9.5 3.7 1.5 5.3l-.94 3.43 3.587-.93z"/>
                </svg>
                Ask caretaker for directions
              </a>
            </div>
          </div>

          {/* Right Column - Real Interactive Google Map (lg:col-span-6) */}
          <div className="lg:col-span-6 fade-up delay-200">
            <div
              className="relative w-full h-[450px] lg:h-[520px] rounded-[24px] overflow-hidden shadow-2xl border border-[var(--border)] bg-[var(--cream)]"
              id="real-map-container"
            >
              {/* Actual Google Maps Interactive Embed */}
              <iframe
                src="https://maps.google.com/maps?q=Barne%20Village,%20Karjat,%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="VSK Eco Forest Farm Location Map"
                className="w-full h-full"
                id="google-maps-embed-iframe"
              ></iframe>

              {/* Sophisticated floating card info overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-[rgba(14,31,9,0.92)] backdrop-blur-md text-white rounded-xl p-4 border border-[rgba(255,255,255,0.08)] flex items-center justify-between shadow-lg pointer-events-auto">
                <div className="flex flex-col">
                  <span className="font-sans text-[9px] uppercase tracking-widest font-semibold text-[var(--gold-light)] mb-0.5">
                    Live Destination Coordinates
                  </span>
                  <span className="font-sans text-xs text-white/95 font-medium">
                    Barne Village, Karjat, Maharashtra
                  </span>
                </div>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-sans text-xs underline font-semibold decoration-[var(--gold)] text-[var(--gold-light)] hover:text-white transition-colors cursor-pointer"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
