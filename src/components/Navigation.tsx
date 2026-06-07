import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Trees } from 'lucide-react';

interface NavigationProps {
  onBookClick: () => void;
}

export default function Navigation({ onBookClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Activities', href: '#activities' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'py-4 bg-[rgba(248,245,239,0.95)] backdrop-blur-md border-b border-[var(--border)] shadow-[0_2px_30px_rgba(0,0,0,0.06)]'
            : 'py-6 bg-[rgba(248,245,239,0.85)] backdrop-blur-sm border-b border-[var(--border-light)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Left */}
          <a
            href="#"
            className="flex items-center gap-2 group transition-opacity hover:opacity-90"
            id="nav-logo"
          >
            <span className="font-display italic text-lg md:text-xl font-medium tracking-tight text-[var(--forest-deep)]">
              VSK Eco Forest Farm
            </span>
            <Trees className="w-4 h-4 text-[var(--sage)] opacity-80" />
          </a>

          {/* Desktop Links Center */}
          <div className="hidden md:flex items-center gap-8" id="desktop-links">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-sans text-[11px] font-medium tracking-[2px] uppercase text-[var(--text-secondary)] hover:text-[var(--forest-deep)] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[var(--gold)] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Right & Hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={onBookClick}
              className="hidden sm:inline-flex items-center justify-center font-sans text-xs font-semibold uppercase tracking-wider text-white bg-[var(--forest-deep)] hover:bg-[var(--forest)] active:scale-95 transition-all duration-300 py-3 px-6 rounded-full hover:shadow-[0_4px_20px_rgba(42,77,20,0.15)] cursor-pointer"
              id="desktop-book-btn"
            >
              Book Now
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="md:hidden flex items-center justify-center p-2 text-[var(--forest-deep)] hover:text-[var(--sage)] transition-colors cursor-pointer"
              aria-label="Toggle menu"
              id="mobile-menu-btn"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Sliding Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-50 bg-[rgba(27,51,16,0.3)] backdrop-blur-sm transition-opacity duration-500 md:hidden ${
          isDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsDrawerOpen(false)}
      >
        <div
          className={`absolute top-0 right-0 w-4/5 max-w-[320px] h-full bg-[var(--cream)] shadow-2xl p-8 flex flex-col justify-between transition-transform duration-500 ease-out-expo ${
            isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
          id="mobile-drawer"
        >
          {/* Drawer Cap */}
          <div>
            <div className="flex items-center justify-between mb-12">
              <span className="font-display italic text-lg text-[var(--forest-deep)]">
                Retreat Menu
              </span>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 text-[var(--forest-deep)] hover:bg-[var(--border-light)] rounded-full transition-colors cursor-pointer"
                id="drawer-close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Links */}
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsDrawerOpen(false)}
                  className="font-sans text-xs font-semibold tracking-[3px] uppercase text-[var(--text-secondary)] hover:text-[var(--forest-deep)] transition-colors py-2 border-b border-[var(--border-light)] flex items-center justify-between"
                >
                  {link.label}
                  <ArrowRight className="w-3.5 h-3.5 opacity-50 text-[var(--gold)]" />
                </a>
              ))}
            </div>
          </div>

          {/* Drawer Bottom CTA */}
          <div className="pt-6 border-t border-[var(--border)]">
            <p className="font-sans text-[10px] tracking-widest text-[var(--text-muted)] uppercase mb-4 text-center">
              Karjat, Maharashtra
            </p>
            <button
              onClick={() => {
                setIsDrawerOpen(false);
                onBookClick();
              }}
              className="w-full flex items-center justify-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-white bg-[var(--forest-deep)] py-4 rounded-full shadow-lg hover:bg-[var(--forest)] cursor-pointer"
              id="drawer-book-btn"
            >
              Book Entire Estate
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
