import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { ArrowRight, ZoomIn } from 'lucide-react';

export default function Gallery() {
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setActivePhotoIdx(index);
    document.body.style.overflow = 'hidden'; // Lock scrolling
  };

  const closeLightbox = () => {
    setActivePhotoIdx(null);
    document.body.style.overflow = ''; // Unlock scrolling
  };

  const nextImage = () => {
    if (activePhotoIdx !== null) {
      setActivePhotoIdx((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : (prev ?? 0) + 1));
    }
  };

  const prevImage = () => {
    if (activePhotoIdx !== null) {
      setActivePhotoIdx((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : (prev ?? 0) - 1));
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextImage();
      } else {
        prevImage();
      }
    }
    setTouchStartX(null);
  };

  React.useEffect(() => {
    if (activePhotoIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        prevImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePhotoIdx]);

  return (
    <section
      id="gallery"
      className="py-24 bg-[var(--warm-white)] border-b border-[var(--border-light)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-16 fade-up delay-100">
          <span className="font-sans text-[10px] md:text-[11px] font-semibold tracking-[3px] uppercase text-[var(--sage)] mb-4 inline-block">
            VISUAL TOUR
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--forest-deep)] tracking-tight leading-tight mb-4">
            The Farm, in Its Own Words
          </h2>
          <p className="font-sans text-light text-sm md:text-base text-[var(--text-secondary)] max-w-xl mx-auto">
            Take a visual walk through the tree-lined paths, sparkling waters, and curated indoor lounging spaces of our private sanctuary.
          </p>
        </div>

        {/* Masonry Columns Layout */}
        <div
          className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance] mx-auto fade-up delay-200"
          id="gallery-masonry"
        >
          {GALLERY_ITEMS.map((item, index) => {
            // Height mapping for beautiful masonry rhythms
            let heightClass = "h-[300px]"; // Medium / Default
            if (item.size === 'short') {
              heightClass = "h-[220px]";
            } else if (item.size === 'tall') {
              heightClass = "h-[380px]";
            }

            const tilts = ['rotate-[-2.5deg]', 'rotate-[1.8deg]', 'rotate-[-1.2deg]', 'rotate-[2.2deg]', 'rotate-[-0.8deg]'];
            const tiltClass = tilts[index % tilts.length];
            const pinColors = ['bg-[#C4943A]', 'bg-[#8B2020]', 'bg-[#5C7A3A]'];
            const pinColorClass = pinColors[Math.floor(index / 2) % pinColors.length];
            const isPinStyle = index % 2 === 0;

            return (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className={`break-inside-avoid mb-6 bg-[#FEFCF8] rounded-xl p-3 pb-5 shadow-[3px_6px_20px_rgba(0,0,0,0.12),-1px_2px_6px_rgba(0,0,0,0.06)] border border-[rgba(0,0,0,0.04)] group cursor-pointer transition-all duration-[350ms] ease-out ${tiltClass} hover:rotate-0 hover:-translate-y-4 hover:scale-[1.02] hover:shadow-[6px_16px_40px_rgba(0,0,0,0.18),-2px_4px_10px_rgba(0,0,0,0.08)] relative`}
                id={`gallery-item-${item.id}`}
              >
                {/* Pin or Tape Element */}
                {isPinStyle ? (
                  <div className={`absolute top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full shadow-md ${pinColorClass} z-20`} />
                ) : (
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-5 bg-[rgba(255,235,180,0.75)] border border-amber-200/10 backdrop-blur-[0.5px] rounded-sm -rotate-2 shadow-sm z-20" />
                )}

                {/* Image Wrap */}
                <div className={`w-full ${heightClass} overflow-hidden rounded-lg relative`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-lg transition-transform duration-500 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    id={`gallery-item-img-${item.id}`}
                  />
                  {/* Subtle inner shadow effect on image borders */}
                  <div className="absolute inset-0 rounded-lg pointer-events-none shadow-[inset_0_0_10px_rgba(0,0,0,0.12)] border border-[rgba(0,0,0,0.02)] z-10" />
                </div>

                {/* Polaroid-style caption with handwritten feel */}
                <div className="mt-3 text-center">
                  <p className="font-sans text-[11.5px] font-semibold tracking-wide text-[var(--text-secondary)]">
                    {item.title}
                  </p>
                  <span className="font-sans text-[9px] uppercase font-bold tracking-widest text-[var(--gold)] opacity-75 block mt-0.5">
                    {item.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button Triggering Sandbox Lightbox Loop */}
        <div className="text-center mt-12 fade-up">
          <button
            onClick={() => openLightbox(0)}
            className="inline-flex items-center gap-2 font-sans font-medium text-xs md:text-sm tracking-wider uppercase text-[var(--forest-deep)] hover:text-white hover:bg-[var(--forest-deep)] border-1.5 border-[var(--forest-deep)] active:scale-95 transition-all duration-300 py-3.5 px-8 rounded-full cursor-pointer hover:shadow-xl shadow-sm"
            id="gallery-view-all-btn"
          >
            Launch Photo Tour <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Cinematic Fullscreen Lightbox Modal */}
      {activePhotoIdx !== null && (
        <div
          id="lightbox-overlay"
          className="lightbox-fade-in"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 9999,
            background: 'rgba(0,0,0,0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <style>{`
            @keyframes lightboxFadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            .lightbox-fade-in {
              animation: lightboxFadeIn 0.25s ease forwards;
            }
            .lightbox-arrow {
              transition: opacity 0.3s ease;
            }
            .lightbox-arrow:hover {
              opacity: 1 !important;
            }
          `}</style>

          {/* Close button top-right */}
          <button
            id="lightbox-close"
            style={{
              position: 'absolute',
              top: '24px',
              right: '32px',
              cursor: 'pointer',
              fontSize: '40px',
              color: 'white',
              opacity: 0.8,
              background: 'none',
              border: 'none',
              lineHeight: '1',
              padding: '4px',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10001,
            }}
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
          >
            &times;
          </button>

          {/* Left arrow ‹ */}
          <button
            id="lightbox-prev"
            className="lightbox-arrow"
            style={{
              position: 'absolute',
              top: '50%',
              left: '24px',
              transform: 'translateY(-50%)',
              color: 'white',
              background: 'none',
              border: 'none',
              fontSize: '48px',
              cursor: 'pointer',
              opacity: 0.7,
              lineHeight: '1',
              zIndex: 10000,
              padding: '10px',
            }}
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
          >
            &#8249;
          </button>

          {/* Centered image display */}
          <img
            id="lightbox-img"
            src={GALLERY_ITEMS[activePhotoIdx].image}
            alt={GALLERY_ITEMS[activePhotoIdx].title}
            style={{
              maxWidth: '90vw',
              maxHeight: '85vh',
              borderRadius: '12px',
              objectFit: 'cover',
            }}
            onClick={(e) => e.stopPropagation()}
            referrerPolicy="no-referrer"
          />

          {/* Right arrow › */}
          <button
            id="lightbox-next"
            className="lightbox-arrow"
            style={{
              position: 'absolute',
              top: '50%',
              right: '24px',
              transform: 'translateY(-50%)',
              color: 'white',
              background: 'none',
              border: 'none',
              fontSize: '48px',
              cursor: 'pointer',
              opacity: 0.7,
              lineHeight: '1',
              zIndex: 10000,
              padding: '10px',
            }}
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
          >
            &#8250;
          </button>

          {/* Image counter bottom-center */}
          <div
            id="lightbox-counter"
            style={{
              position: 'absolute',
              bottom: '24px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: "'Jost', sans-serif",
              color: 'white',
              fontSize: '14px',
            }}
          >
            {activePhotoIdx + 1} / {GALLERY_ITEMS.length}
          </div>
        </div>
      )}
    </section>
  );
}
