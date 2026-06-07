import { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import About from './components/About';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Activities from './components/Activities';
import Pricing from './components/Pricing';
import FaqAccordion from './components/FaqAccordion';
import Testimonial from './components/Testimonial';
import Location from './components/Location';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scroll for Back to Top Button visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set up Intersection Observer for luxurious editorial fade-up scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.08, // Trigger relatively early for high fluid responsiveness
        rootMargin: '0px 0px -40px 0px', // Offset to animate slightly before entering viewport
      }
    );

    // Dynamic scan of all elements with fade-up class
    const animElements = document.querySelectorAll('.fade-up');
    animElements.forEach((el) => observer.observe(el));

    return () => {
      animElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Scroll actions callbacks
  const handleScrollToBooking = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[var(--cream)] min-h-screen text-[var(--text-primary)] font-sans antialiased selection:bg-[var(--sage-light)] selection:text-[var(--forest-deep)]">
      {/* 1. Header Navigation */}
      <Navigation onBookClick={handleScrollToBooking} />

      {/* 2. Hero Splasher */}
      <Hero onReserveClick={handleScrollToBooking} onExploreClick={handleScrollToAbout} />

      {/* 3. Marquee Infinite Loop Strip */}
      <MarqueeStrip />

      {/* 4. Asymmetric About Content */}
      <About />

      {/* 5. Custom Bento Grid Amenities */}
      <Amenities />

      {/* 6. Masonry Photo Gallery */}
      <Gallery />

      {/* 7. Scenic Outdoor/Indoor Activities */}
      <Activities />

      {/* 8. Solid Forest-Deep Pricing Grid */}
      <Pricing onBookClick={handleScrollToBooking} />

      {/* NEW: FAQ Accordion Section */}
      <FaqAccordion />

      {/* 9. Glowing Quote Testimonials Slider */}
      <Testimonial />

      {/* 10. Transit Coordinates Info & Map Card */}
      <Location />

      {/* 11. Fully Styled Booking Form Panel */}
      <ContactForm />

      {/* 12. Boutique Solid Dark Footer */}
      <Footer />

      {/* --- FLOATING CONTROLS --- */}

      {/* WhatsApp Fixed Anchor Button */}
      <a
        href="https://wa.me/918080180149?text=Hi%2C%20I%27m%20interested%20in%20booking%20VSK%20Eco%20Forest%20Farm.%20Could%20you%20please%20share%20availability%20and%20pricing%20details%3F"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:scale-110 hover:-translate-y-1 active:scale-95 transition-all duration-300 group cursor-pointer"
        id="floating-whatsapp-trigger"
        aria-label="Connect on WhatsApp"
      >
        {/* Absolute Pulsing Glow ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-35 pointer-events-none"></span>

        {/* Custom Vector WhatsApp Path Icon */}
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.53 1.036 3.534l-.675 2.463 2.53-.663a5.73 5.73 0 0 0 2.877.77h.002c3.182 0 5.768-2.586 5.769-5.766.001-3.18-2.585-5.704-5.771-5.704zm3.435 8.16c-.147.41-.755.772-1.045.815-.286.04-.633.064-1.065-.072-.27-.087-.6-.194-1.033-.383-1.841-.75-3.033-2.614-3.125-2.738-.093-.122-.767-.999-.767-1.998s.527-1.493.714-1.69c.186-.197.41-.247.545-.247.135 0 .27 0 .385.006.118.006.27-.044.425.321.162.384.557 1.345.606 1.444.048.099.08.214.015.345-.064.13-.099.214-.197.329-.098.114-.207.255-.296.345-.1.1-.202.21-.087.41.115.197.51.84 1.1 1.362.754.673 1.393.882 1.59.98.197.1.312.083.43-.05.118-.135.512-.596.647-.798.136-.2.27-.165.41-.115.14.05.882.416 1.034.492.152.076.255.115.293.18.038.067.038.384-.11.795z"/>
        </svg>

        {/* On Hover tooltip */}
        <span
          className="absolute right-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none text-white bg-[var(--forest-deep)] rounded-[8px] py-[6px] px-[12px] font-medium text-[12px] whitespace-nowrap shadow-xl border border-[rgba(255,255,255,0.08)]"
          style={{ fontFamily: "'Jost', sans-serif" }}
        >
          Chat with us
        </span>
      </a>

      {/* Smooth Back to Top Scroll Arrow */}
      <button
        onClick={handleScrollToTop}
        className={`fixed bottom-24 right-7 z-40 p-3.5 bg-white hover:bg-[var(--border-light)] hover:border-[var(--sage)] border border-[var(--border)] text-[var(--forest-deep)] rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 active:scale-90 cursor-pointer ${
          showBackToTop ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
        }`}
        id="back-to-top-button"
        aria-label="Back to top"
      >
        <ArrowUp className="w-4 h-4 text-[var(--forest-deep)] stroke-[2.5px]" />
      </button>
    </div>
  );
}
