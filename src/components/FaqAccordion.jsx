"use client";

import { useState } from "react";

const faqs = [
  { q: "How much notice do you need for a cake order?", a: "For custom wedding cakes, we recommend 3-6 months notice. For birthday and celebration cakes, 2-3 weeks is usually sufficient, but please reach out as early as possible!" },
  { q: "Do you offer allergy-friendly options?", a: "Yes! We offer gluten-free, dairy-free, and vegan options. Please note that our kitchen handles nuts, gluten, and dairy, so we cannot guarantee a 100% trace-free environment." },
  { q: "Do you deliver?", a: "Absolutely. We deliver across the Perth metro area. Delivery fees are calculated based on the distance from our kitchen." },
  { q: "Can I do a tasting before booking my wedding cake?", a: "Yes, we offer tasting boxes for wedding clients to take home and sample our most popular flavors." },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="container mx-auto px-4 py-16 scroll-mt-20 max-w-3xl">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-secondary mb-4">Common Questions</h2>
      </div>
      
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
            <button 
              className="w-full text-left px-6 py-4 flex items-center justify-between font-bold text-lg focus:outline-none hover:bg-gray-50 transition-colors"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              {faq.q}
              <span className={`transform transition-transform text-primary ${openIndex === i ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>
            {openIndex === i && (
              <div className="px-6 pb-4 text-gray-700 bg-gray-50 border-t border-gray-100 pt-4">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
