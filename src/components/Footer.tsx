import { Trees, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="bg-[#0E1F09] pt-16 pb-8 text-white/90 border-t border-[#091506] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top Row: Logo Left + Social Right */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b border-[rgba(255,255,255,0.08)] pb-10 mb-12 gap-6">
          <div className="flex items-center gap-2">
            <span className="font-display italic text-2xl font-medium tracking-tight text-white">
              VSK Eco Forest Farm
            </span>
            <Trees className="w-5 h-5 text-[var(--sage-light)] opacity-80" />
          </div>

          {/* Social Icons Right */}
          <div className="flex items-center gap-4" id="footer-socials">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-[rgba(255,255,255,0.04)] hover:bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.08)] text-white hover:text-[var(--gold)] rounded-full transition-all cursor-pointer"
              aria-label="Instagram Profile"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-[rgba(255,255,255,0.04)] hover:bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.08)] text-white hover:text-[var(--gold)] rounded-full transition-all cursor-pointer"
              aria-label="Facebook Profile"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Three Columns Below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16" id="footer-columns">
          
          {/* Col 1 - Navigation Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-[11px] font-semibold tracking-[3px] uppercase text-[var(--gold-light)]">
              Quick Navigation
            </h4>
            <div className="flex flex-col gap-2">
              <a href="#about" className="font-sans text-xs text-white/60 hover:text-white transition-colors max-w-max">About Estate</a>
              <a href="#amenities" className="font-sans text-xs text-white/60 hover:text-white transition-colors max-w-max">Property Amenities</a>
              <a href="#gallery" className="font-sans text-xs text-white/60 hover:text-white transition-colors max-w-max">Photo Gallery</a>
              <a href="#activities" className="font-sans text-xs text-white/60 hover:text-white transition-colors max-w-max">Lawn Activities</a>
              <a href="#pricing" className="font-sans text-xs text-white/60 hover:text-white transition-colors max-w-max">Honest Rates</a>
              <a href="#contact" className="font-sans text-xs text-white/60 hover:text-white transition-colors max-w-max">Check Availability</a>
            </div>
          </div>

          {/* Col 2 - Experiences Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-[11px] font-semibold tracking-[3px] uppercase text-[var(--gold-light)]">
              The Experiences
            </h4>
            <div className="flex flex-col gap-2">
              <span className="font-sans text-xs text-white/60">Glow-lit Swimming Pool</span>
              <span className="font-sans text-xs text-white/60">3 Acres of Organic Mango Trees</span>
              <span className="font-sans text-xs text-white/60">Late Night Barbecue Grill</span>
              <span className="font-sans text-xs text-white/60">Professional Snooker Tournament</span>
              <span className="font-sans text-xs text-white/60">Cozy Star Sky Camping Tents</span>
              <span className="font-sans text-xs text-white/60">Family Bonfire Gathering</span>
            </div>
          </div>

          {/* Col 3 - Contact Info Details */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-[11px] font-semibold tracking-[3px] uppercase text-[var(--gold-light)]">
              Contact & Hours
            </h4>
            <div className="flex flex-col gap-3 font-sans text-xs text-white/65">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--sage-light)] flex-shrink-0" />
                <p className="leading-relaxed">Barne Village, Karjat, Maharashtra — 410201</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--sage-light)] flex-shrink-0" />
                <a href="tel:+918080180149" className="hover:text-white transition-colors">+91 80801 80149</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[var(--sage-light)] flex-shrink-0" />
                <a href="mailto:booking@vskecoforestfarm.com" className="hover:text-white transition-colors">booking@vskecoforestfarm.com</a>
              </div>
              <div className="pt-2 border-t border-[rgba(255,255,255,0.06)] mt-2">
                <p className="text-[10px] text-white/40 italic">Inquiries: 9:00 AM — 9:00 PM Daily</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Divider + Copyrights */}
        <div className="border-t border-[rgba(255,255,255,0.06)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="font-sans text-[11px] text-white/40 font-light">
            © {currentYear} VSK Eco Forest Farm · Karjat, Maharashtra. All rights reserved.
          </p>
          <p className="font-sans text-[11px] text-white/50 flex items-center gap-1">
            <span>🌿</span>
            <span className="font-medium">Where nature is home. · Karjat, Maharashtra.</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
