import React, { useState } from 'react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    question: "What is the check-in and check-out time?",
    answer: "Check-in is at 12:00 PM and check-out is at 11:00 AM. Early check-in or late check-out may be arranged based on availability — just let us know in advance."
  },
  {
    question: "How does the per-person pricing work?",
    answer: "We price per person rather than a flat property rate — weekdays are ₹1,500 per person per night, and weekends (Friday, Saturday, Sunday & public holidays) are ₹2,000 per person per night. The entire 3-acre estate remains exclusively yours regardless of group size. A minimum of 15 guests is recommended to make the most of the space."
  },
  {
    question: "How many guests can the property accommodate?",
    answer: "The property comfortably accommodates 15 to 25 guests. We have 3 AC master bedrooms with attached washrooms, plus 4 camping tents for additional guests."
  },
  {
    question: "Is alcohol allowed on the property?",
    answer: "Yes, alcohol is permitted on the property. Please consume responsibly and ensure all waste is disposed of properly."
  },
  {
    question: "Can we cook our own food?",
    answer: "Yes, self-cooking is allowed. The kitchen is fully equipped with a gas stove, refrigerator, utensils, plates, and glasses. A charge of ₹1,500 applies for gas cylinder usage and kitchen cleaning."
  },
  {
    question: "Is there a food package available?",
    answer: "Yes — we offer a catered food package at ₹1,200 per person, which includes Lunch, Dinner, and Breakfast (Veg & Non-Veg). We can also arrange food delivery via Zomato."
  },
  {
    question: "Is there parking available?",
    answer: "Yes, ample parking space is available within the property compound for cars and vehicles."
  },
  {
    question: "Is there power backup?",
    answer: "Yes, inverter backup is available for 7–8 hours. Please note that ACs and geysers are not supported on the inverter during low voltage or power failures from MSEB."
  },
  {
    question: "How far is the property from Karjat Railway Station?",
    answer: "The property is just 7 km from Karjat Railway Station — approximately a 5-minute drive. Cabs, autos, and taxis are easily available from the station."
  },
  {
    question: "What is the security deposit and cancellation policy?",
    answer: "A refundable security deposit of ₹3,000 is collected at check-in and returned at check-out, subject to no property damage. Advance payment is non-refundable in case of cancellation. Date adjustment or carry-forward is subject to availability."
  },
  {
    question: "Are pets allowed?",
    answer: "We currently do not allow pets on the property. We apologize for the inconvenience."
  }
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="bg-[var(--cream)] border-b border-[var(--border)]"
      style={{ padding: '100px 24px' }}
    >
      <div className="max-w-7xl mx-auto md:px-[56px] lg:px-[80px]">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto fade-up delay-100">
          <span
            className="font-sans text-[10px] md:text-[11px] font-semibold tracking-[3px] uppercase text-[var(--sage)] mb-4 inline-block"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            BEFORE YOU BOOK
          </span>
          <h2
            className="font-display text-4xl md:text-[44px] font-light text-[var(--forest-deep)] tracking-tight leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Questions, Answered.
          </h2>
          <p
            className="font-sans text-[16px] text-[var(--text-secondary)] leading-relaxed"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            Everything you need to know before reaching out.
          </p>
        </div>

        {/* FAQ Items Loop */}
        <div className="max-w-[760px] mx-auto fade-up delay-200" id="faq-accordion-container">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                style={{
                  borderBottom: '1px solid var(--border)',
                  padding: '20px 0',
                }}
                id={`faq-item-${index}`}
              >
                {/* Question Row */}
                <div
                  onClick={() => toggleItem(index)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                  }}
                  id={`faq-question-row-${index}`}
                >
                  <span
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 500,
                      fontSize: '16px',
                      color: isOpen ? 'var(--forest-deep)' : 'var(--text-primary)',
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {item.question}
                  </span>

                  {/* Toggle Icon */}
                  <span
                    style={{
                      fontSize: '22px',
                      color: 'var(--sage)',
                      transition: 'transform 0.3s ease',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                      display: 'inline-block',
                      lineHeight: '1',
                      userSelect: 'none',
                    }}
                  >
                    +
                  </span>
                </div>

                {/* Answer block with max-height slider animation */}
                <div
                  style={{
                    maxHeight: isOpen ? '200px' : '0px',
                    overflow: 'hidden',
                    transition: 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  id={`faq-answer-block-${index}`}
                >
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 300,
                      fontSize: '15px',
                      color: 'var(--text-secondary)',
                      lineHeight: '1.8',
                      paddingTop: '12px',
                    }}
                  >
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
