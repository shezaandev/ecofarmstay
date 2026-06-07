import { useState, useEffect } from 'react';
import { TESTIMONIALS_DATA } from '../data';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonial() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevTestimonial = () => {
    setActiveIdx((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setActiveIdx((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  // Auto-slide testimonials every 8 seconds for a lively touch
  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-[var(--cream)] border-b border-[var(--border)] relative overflow-hidden"
    >
      {/* Background decorative blurry green blob */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[var(--sage-light)] opacity-10 blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative flex flex-col items-center">
        
        {/* Large Absolute-Positioned Opening Quote Background Mark */}
        <div className="absolute -top-16 md:-top-24 left-4 md:left-12 font-display text-8xl md:text-[140px] text-[var(--sage-light)] opacity-20 pointer-events-none select-none leading-none">
          “
        </div>

        {/* Testimonial Active Quote Area */}
        <div className="text-center z-10 w-full min-h-[180px] flex flex-col items-center justify-center fade-up delay-100">
          <p className="font-display italic text-xl sm:text-2xl md:text-3xl text-[var(--forest-deep)] max-w-2xl leading-relaxed mb-8 transition-opacity duration-500">
            {TESTIMONIALS_DATA[activeIdx].quote}
          </p>

          {/* Author Details with Sage dash */}
          <div className="flex items-center gap-2 font-sans text-xs sm:text-sm tracking-wide font-semibold text-[var(--sage)] uppercase transition-opacity duration-300">
            <span className="w-6 h-[1.5px] bg-[var(--sage-light)] inline-block"></span>
            <span>
              — {TESTIMONIALS_DATA[activeIdx].author}, {TESTIMONIALS_DATA[activeIdx].location}
            </span>
          </div>
        </div>

        {/* Carousel Indicators and Manual Controls */}
        <div className="flex items-center justify-center gap-6 mt-12 z-20">
          <button
            onClick={prevTestimonial}
            className="p-2 border border-[var(--border)] bg-white hover:bg-[var(--border-light)] text-[var(--forest-deep)] rounded-full transition-colors cursor-pointer hover:shadow-md"
            aria-label="Previous quote"
            id="testimonial-prev-btn"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {TESTIMONIALS_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIdx === idx ? 'w-6 bg-[var(--sage)]' : 'w-1.5 bg-[var(--border)]'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="p-2 border border-[var(--border)] bg-white hover:bg-[var(--border-light)] text-[var(--forest-deep)] rounded-full transition-colors cursor-pointer hover:shadow-md"
            aria-label="Next quote"
            id="testimonial-next-btn"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
