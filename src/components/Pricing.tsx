import { PRICING_PLANS } from '../data';
import { Check, Flame, Trophy, Utensils } from 'lucide-react';

interface PricingProps {
  onBookClick: () => void;
}

export default function Pricing({ onBookClick }: PricingProps) {
  return (
    <section
      id="pricing"
      className="py-24 md:py-32 bg-[var(--forest-deep)] border-b border-[#0E1F09] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto fade-up delay-100">
          <span className="font-sans text-[10px] md:text-[11px] font-semibold tracking-[3px] uppercase text-[var(--gold)] mb-4 inline-block">
            RATES & EXCLUSIVE BOOKINGS
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-white tracking-tight leading-tight mb-4">
            Honest Pricing. No Hidden Surprises.
          </h2>
          <p className="font-sans text-light text-sm md:text-base text-emerald-50/70">
            Priced per person, not per property. Rates are all-inclusive of our luxury outdoor pools, lawn activities, and snooker arenas. The more your group, the better the value. No hidden resort fees.
          </p>
        </div>

        {/* Pricing Cards Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-20 fade-up delay-200">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-[var(--warm-white)] rounded-[24px] p-8 md:p-12 text-[var(--text-primary)] flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${plan.isPopular
                  ? 'border-2 border-[var(--gold)] shadow-[0_20px_50px_rgba(196,148,58,0.15)] md:scale-102 z-10'
                  : 'border border-[var(--border)] shadow-xl'
                }`}
              id={`pricing-card-${plan.id}`}
            >
              {/* Popularity Badge */}
              {plan.isPopular && (
                <div className="absolute -top-4 right-8 bg-[var(--gold)] text-[var(--forest-deep)] font-sans text-[10px] font-bold tracking-widest uppercase py-1.5 px-4 rounded-full shadow-md">
                  Most Booked
                </div>
              )}

              <div>
                {/* Day Tag Pill */}
                <div className="mb-6">
                  <span className="bg-[var(--forest-deep)] text-white font-sans text-[10px] font-bold tracking-wider uppercase py-1 px-3 rounded-full">
                    {plan.dayType}
                  </span>
                </div>

                {/* Plan Title */}
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[var(--forest-deep)] mb-3">
                  {plan.title}
                </h3>

                {/* Price Label */}
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-[var(--forest-deep)] tracking-tight">
                    {plan.price}
                  </span>
                  <span className="font-sans text-xs text-[var(--text-secondary)] font-medium uppercase tracking-wider">
                    / {plan.priceLabel}
                  </span>
                </div>
                <p className="font-sans text-[11px] text-[var(--sage)] font-semibold tracking-wide uppercase mt-1 mb-4">
                  Min. 10 guests · Entire estate exclusively yours
                </p>

                {/* Small Description */}
                <p className="font-sans text-light text-sm text-[var(--text-secondary)] mb-8 leading-relaxed">
                  {plan.description}
                </p>

                {/* Divider Line */}
                <hr className="border-[var(--border)] mb-8" />

                {/* Feature List checklist */}
                <ul className="space-y-4 mb-10" id={`pricing-features-${plan.id}`}>
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[rgba(92,122,58,0.1)] flex items-center justify-center text-[var(--sage)] mt-0.5 flex-shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-sans text-xs sm:text-sm text-[var(--text-secondary)]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button CTA */}
              <button
                onClick={onBookClick}
                className={`w-full py-4 rounded-xl font-sans font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer ${plan.isPopular
                    ? 'bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--forest-deep)] font-bold hover:shadow-lg shadow-[var(--gold)]/20'
                    : 'bg-[var(--forest-deep)] hover:bg-[var(--forest)] text-white hover:shadow-lg shadow-[var(--forest)]/10'
                  }`}
                id={`pricing-booking-btn-${plan.id}`}
              >
                Secure Booking Window →
              </button>
            </div>
          ))}
        </div>

        {/* Add-ons Tiles Header */}
        <div className="text-center mb-8 fade-up">
          <p className="font-sans text-xs tracking-[2px] uppercase text-[var(--sage-light)]">
            OPTIONAL RETREAT ADD-ONS
          </p>
        </div>

        {/* Add-ons Tiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 fade-up delay-100" id="pricing-addons">

          {/* Tile 1 */}
          <div className="bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] rounded-2xl p-6 hover:border-[rgba(232,201,122,0.3)] transition-colors group">
            <div className="text-2xl mb-4 text-[var(--gold)] flex items-center gap-3">
              <Utensils className="w-6 h-6 text-[var(--gold-light)]" />
              <span className="font-display italic text-lg text-white font-medium">Chef on Call / Local Meals</span>
            </div>
            <p className="font-sans text-light text-[13px] text-emerald-50/60 leading-relaxed">
              Savor fresh, local Maharashtrian village-style vegetarian or non-vegetarian meals prepared fresh on order by our private cooks. Pre-booking required.
            </p>
          </div>

          {/* Tile 2 */}
          <div className="bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] rounded-2xl p-6 hover:border-[rgba(232,201,122,0.3)] transition-colors group">
            <div className="text-2xl mb-4 text-[var(--gold)] flex items-center gap-3">
              <Flame className="w-6 h-6 text-[var(--gold-light)]" />
              <span className="font-display italic text-lg text-white font-medium">BBQ Platters & Grills</span>
            </div>
            <p className="font-sans text-light text-[13px] text-emerald-50/60 leading-relaxed">
              Request pre-marinated tandoor skewers and fresh coals for a stellar self-grill session at the outdoor barbecue pavilion. Enjoy late hot bites.
            </p>
          </div>

          {/* Tile 3 */}
          <div className="bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] rounded-2xl p-6 hover:border-[rgba(232,201,122,0.3)] transition-colors group">
            <div className="text-2xl mb-4 text-[var(--gold)] flex items-center gap-3">
              <Trophy className="w-6 h-6 text-[var(--gold-light)]" />
              <span className="font-display italic text-lg text-white font-medium">Extra Tents & Bedding</span>
            </div>
            <p className="font-sans text-light text-[13px] text-emerald-50/60 leading-relaxed">
              Bringing a larger crew? We can set up high-end, weather-proof water-resistant camping tents and extra floor bedding for cozy star nights.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
