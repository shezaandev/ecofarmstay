import React, { useState } from 'react';
import { BookingForm as FormState } from '../types';
import { Phone, Calendar, Users, Mail, Check, MessageSquare, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: 15,
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 15 : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic Validation
    if (!formData.name.trim()) return setError("Please enter your name");
    if (!formData.phone.trim()) return setError("Please enter a valid phone number");
    if (!formData.checkIn) return setError("Please specify check-in date");
    if (!formData.checkOut) return setError("Please specify check-out date");

    setIsSubmitting(true);

    // Simulate luxury booking response delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Optionally redirect/open WhatsApp with prefilled message to easily link booking
      const waText = `Hello VSK Eco Forest Farm! I've sent a booking request:
- Name: ${formData.name}
- Phone: ${formData.phone}
- Email: ${formData.email}
- Dates: ${formData.checkIn} to ${formData.checkOut}
- Guests: ${formData.guests}
- Remarks: ${formData.message}`;
      
      const encodedText = encodeURIComponent(waText);
      const waLink = `https://wa.me/918080180149?text=${encodedText}`;
      
      // Auto-trigger WhatsApp link in a new tab so user gets immediate response
      setTimeout(() => {
        window.open(waLink, '_blank');
      }, 1500);

    }, 1800);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[var(--cream)] border-b border-[var(--border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto fade-up delay-100">
          <span className="font-sans text-[10px] md:text-[11px] font-semibold tracking-[3px] uppercase text-[var(--sage)] mb-4 inline-block">
            GET IN TOUCH
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--forest-deep)] tracking-tight leading-tight mb-4">
            Ready to Escape? Let's Make It Happen.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column (Info Card - lg:col-span-5) */}
          <div className="lg:col-span-5 bg-[var(--forest-deep)] rounded-[28px] p-8 md:p-12 lg:p-14 text-white relative overflow-hidden flex flex-col justify-between shadow-2xl border border-[rgba(255,255,255,0.06)] fade-up delay-100">
            {/* Background elegant leaf design SVG */}
            <div className="absolute top-[-40px] right-[-40px] opacity-10 w-64 h-64 pointer-events-none select-none">
              <svg className="w-full h-full fill-current text-white/50" viewBox="0 0 100 100">
                <path d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm0 90C28 90 10 72 10 50s18-40 40-40 40 18 40 40-18 40-40 40zm10-55c-2-.6-4.2-1-6.5-1.1v-4.4h-5v4.3c-2.3 0-4.5.3-6.5.9l1.1 4.9c1.6-.4 3.4-.6 5.4-.6v6.4c-4.4.9-7 3-7 6.1s2.6 5 7 5.7V77h5v-6.3c2.4-.1 4.7-.5 6.8-1.2l-1.3-4.8c-1.8.6-3.7.9-5.5.9v-6.5c4.7-.9 7.5-2.8 7.5-6s-2.8-5-7.5-5.6v-3.4c2 0 3.7.2 5.2.5zm-11.5 17.2c-1.6-.3-2.5-.9-2.5-1.9s.9-1.6 2.5-2v3.9zm5 9.7c1.8-.4 2.8-1 2.8-2.1s-1-1.7-2.8-2.1v4.2z" />
              </svg>
            </div>

            <div className="z-10 relative">
              <span className="font-sans text-[10px] tracking-[4px] font-bold text-[var(--gold)] mb-4 block uppercase">
                EXCLUSIVE RETREAT BOOKINGS
              </span>
              <h3 className="font-display italic text-3xl md:text-4xl font-light leading-tight mb-4">
                VSK Eco Forest Farm
              </h3>
              <p className="font-sans text-light text-sm md:text-base text-zinc-300 leading-relaxed max-w-sm mb-12">
                Your private piece of paradise in the Western Ghats. Fully custom bookings. Exclusive 3-acre gated layout.
              </p>

              {/* Directly dial metrics details */}
              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[var(--gold-light)]">
                    <Phone className="w-4 h-4 text-[var(--gold-light)]" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] uppercase font-bold tracking-wider text-zinc-400 block">
                      Direct Hotline
                    </span>
                    <a href="tel:+918080180149" className="font-display font-medium text-xl md:text-2xl text-[var(--gold-light)] hover:underline">
                      +91 80801 80149
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[var(--gold-light)]">
                    <Mail className="w-4 h-4 text-[var(--gold-light)]" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] uppercase font-bold tracking-wider text-zinc-400 block">
                      Inquiries Email
                    </span>
                    <a href="mailto:booking@vskecoforestfarm.com" className="font-sans font-medium text-sm text-zinc-100 hover:underline">
                      booking@vskecoforestfarm.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom details card */}
            <div className="z-10 relative border-t border-[rgba(255,255,255,0.1)] pt-8">
              {/* WhatsApp direct connection details */}
              <a
                href="https://wa.me/918080180149?text=Hi%2C%20I%27m%20interested%20in%20booking%20VSK%20Eco%20Forest%20Farm.%20Could%20you%20please%20share%20availability%20and%20pricing%20details%3F"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20ba56] text-white font-sans text-xs font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-md hover:shadow-lg cursor-pointer hover:scale-101 active:scale-99 mb-4"
                id="contact-whatsapp-direct"
              >
                {/* Embedded WhatsApp Icon */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.53 1.036 3.534l-.675 2.463 2.53-.663a5.73 5.73 0 0 0 2.877.77h.002c3.182 0 5.768-2.586 5.769-5.766.001-3.18-2.585-5.704-5.771-5.704zm3.435 8.16c-.147.41-.755.772-1.045.815-.286.04-.633.064-1.065-.072-.27-.087-.6-.194-1.033-.383-1.841-.75-3.033-2.614-3.125-2.738-.093-.122-.767-.999-.767-1.998s.527-1.493.714-1.69c.186-.197.41-.247.545-.247.135 0 .27 0 .385.006.118.006.27-.044.425.321.162.384.557 1.345.606 1.444.048.099.08.214.015.345-.064.13-.099.214-.197.329-.098.114-.207.255-.296.345-.1.1-.202.21-.087.41.115.197.51.84 1.1 1.362.754.673 1.393.882 1.59.98.197.1.312.083.43-.05.118-.135.512-.596.647-.798.136-.2.27-.165.41-.115.14.05.882.416 1.034.492.152.076.255.115.293.18.038.067.038.384-.11.795z"/>
                </svg>
                Book Directly via WhatsApp
              </a>
              <p className="font-sans text-[11px] text-zinc-400 text-center italic">
                We'll confirm your booking within 24 hours. Reach us on WhatsApp for the fastest response.
              </p>
            </div>
          </div>

          {/* Right Column (High end styled Booking Form - lg:col-span-7) */}
          <div className="lg:col-span-7 bg-white rounded-[28px] p-8 md:p-12 shadow-xl border border-[var(--border)] flex flex-col justify-center fade-up delay-200">
            {isSubmitted ? (
              <div className="text-center py-12 px-4" id="booking-success-card">
                <div className="w-16 h-16 rounded-full bg-[rgba(92,122,58,0.15)] flex items-center justify-center text-[var(--sage)] mx-auto mb-6">
                  <Check className="w-8 h-8 text-[var(--sage)] stroke-[2.5px]" />
                </div>
                <h4 className="font-display text-2xl md:text-3xl font-medium text-[var(--forest-deep)] mb-4">
                  Request Initiated!
                </h4>
                <p className="font-sans text-[var(--text-secondary)] text-sm md:text-base leading-relaxed max-w-md mx-auto mb-8">
                  Thank you, <strong className="text-[var(--forest-deep)]">{formData.name}</strong>. We have registered your retreat details. Opening WhatsApp connection shortly to confirm your specific dates!
                </p>
                <div className="p-4 bg-[var(--cream)] border border-[var(--border-light)] rounded-xl max-w-sm mx-auto flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[var(--sage)] flex-shrink-0 mt-0.5" />
                  <p className="font-sans text-[11px] text-[var(--text-secondary)] text-left leading-normal">
                    Or if redirect doesn't trigger automatically, please hit the direct hotline link at <a href="tel:+918080180149" className="font-bold underline">+91 80801 80149</a>.
                  </p>
                </div>

                <div className="mt-8 flex justify-center">
                  <a
                    href="https://wa.me/918080180149?text=Hi%2C%20I%27m%20interested%20in%20booking%20VSK%20Eco%20Forest%20Farm.%20Could%20you%20please%20share%20availability%20and%20pricing%20details%3F"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:underline text-[var(--sage)] transition-colors cursor-pointer"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 500,
                      fontSize: '14px',
                    }}
                    id="success-whatsapp-secondary-cta"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.53 1.036 3.534l-.675 2.463 2.53-.663a5.73 5.73 0 0 0 2.877.77h.002c3.182 0 5.768-2.586 5.769-5.766.001-3.18-2.585-5.704-5.771-5.704zm3.435 8.16c-.147.41-.755.772-1.045.815-.286.04-.633.064-1.065-.072-.27-.087-.6-.194-1.033-.383-1.841-.75-3.033-2.614-3.125-2.738-.093-.122-.767-.999-.767-1.998s.527-1.493.714-1.69c.186-.197.41-.247.545-.247.135 0 .27 0 .385.006.118.006.27-.044.425.321.162.384.557 1.345.606 1.444.048.099.08.214.015.345-.064.13-.099.214-.197.329-.098.114-.207.255-.296.345-.1.1-.202.21-.087.41.115.197.51.84 1.1 1.362.754.673 1.393.882 1.59.98.197.1.312.083.43-.05.118-.135.512-.596.647-.798.136-.2.27-.165.41-.115.14.05.882.416 1.034.492.152.076.255.115.293.18.038.067.038.384-.11.795z"/>
                    </svg>
                    Or reach us instantly on WhatsApp -&gt;
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" id="booking-form-element">
                
                {/* Title */}
                <div className="border-b border-[var(--border-light)] pb-4 mb-4">
                  <h4 className="font-display text-xl md:text-2xl font-semibold text-[var(--forest-deep)]">
                    Check Availability
                  </h4>
                  <p className="font-sans text-[11px] tracking-wide text-[var(--text-muted)] uppercase mt-1">
                    Please submit your specific date choices below
                  </p>
                </div>

                {/* Error Banner */}
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex items-center gap-3 text-sm font-sans" id="form-error-banner">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Form Inputs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-sans font-bold text-[10px] tracking-wider uppercase text-[var(--text-secondary)]">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Rahul Mehta"
                      className="w-full bg-white border border-[var(--border)] rounded-xl py-3.5 px-4 text-sm font-sans focus:border-[var(--sage)] focus:shadow-md transition-all placeholder-zinc-300"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="font-sans font-bold text-[10px] tracking-wider uppercase text-[var(--text-secondary)]">
                      Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g., +91 98765 43210"
                      className="w-full bg-white border border-[var(--border)] rounded-xl py-3.5 px-4 text-sm font-sans focus:border-[var(--sage)] focus:shadow-md transition-all placeholder-zinc-300"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-sans font-bold text-[10px] tracking-wider uppercase text-[var(--text-secondary)]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g., rahul@example.com"
                      className="w-full bg-white border border-[var(--border)] rounded-xl py-3.5 px-4 text-sm font-sans focus:border-[var(--sage)] focus:shadow-md transition-all placeholder-zinc-300"
                    />
                  </div>

                  {/* Guess Dropdown select */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="guests" className="font-sans font-bold text-[10px] tracking-wider uppercase text-[var(--text-secondary)]">
                      Total Guests Count
                    </label>
                    <div className="relative">
                      <select
                        name="guests"
                        id="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full bg-white border border-[var(--border)] rounded-xl py-3.5 px-4 text-sm font-sans focus:border-[var(--sage)] focus:shadow-md transition-all appearance-none cursor-pointer"
                      >
                        {Array.from({ length: 25 }, (_, i) => i + 1).map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Guest' : 'Guests'} {num === 15 ? '(Standard Max)' : ''} {num === 25 ? '(Absolute Max)' : ''}
                          </option>
                        ))}
                      </select>
                      <Users className="w-4 h-4 text-[var(--text-muted)] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Checkin Date */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="checkIn" className="font-sans font-bold text-[10px] tracking-wider uppercase text-[var(--text-secondary)]">
                      Check-In Date
                    </label>
                    <div className="relative">
                      <input
                        required
                        type="date"
                        name="checkIn"
                        id="checkIn"
                        value={formData.checkIn}
                        onChange={handleChange}
                        className="w-full bg-white border border-[var(--border)] rounded-xl py-3.5 px-4 text-sm font-sans focus:border-[var(--sage)] focus:shadow-md transition-all cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Checkout Date */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="checkOut" className="font-sans font-bold text-[10px] tracking-wider uppercase text-[var(--text-secondary)]">
                      Check-Out Date
                    </label>
                    <div className="relative">
                      <input
                        required
                        type="date"
                        name="checkOut"
                        id="checkOut"
                        value={formData.checkOut}
                        onChange={handleChange}
                        className="w-full bg-white border border-[var(--border)] rounded-xl py-3.5 px-4 text-sm font-sans focus:border-[var(--sage)] focus:shadow-md transition-all cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Message / Remarks */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-sans font-bold text-[10px] tracking-wider uppercase text-[var(--text-secondary)]">
                    Notes / Custom Requests (Optional)
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="e.g. Requesting vegetarian chef services, Snooker tournaments set, bbq marination help..."
                    className="w-full bg-white border border-[var(--border)] rounded-xl py-3.5 px-4 text-sm font-sans focus:border-[var(--sage)] focus:shadow-md transition-all placeholder-zinc-300 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 text-white font-sans font-bold text-xs sm:text-sm uppercase tracking-widest bg-[var(--forest-deep)] hover:bg-[var(--forest)] disabled:bg-[var(--text-muted)] rounded-xl transition-all shadow-md hover:shadow-xl cursor-pointer flex items-center justify-center gap-2"
                  id="booking-submit-btn"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Locking Booking Info...
                    </>
                  ) : (
                    "Submit Retreat Proposal →"
                  )}
                </button>

                {/* Refund disclaimer text */}
                <p className="font-sans font-light text-[11px] text-[var(--text-muted)] text-center leading-normal">
                  * ₹3,000 fully refundable damage/cleaning security deposit required during check-in. Solid advance token payment required to secure specific dates.
                </p>

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
