import { useState } from "react";

const faqs = [
  {
    question: "What is the total investment required?",
    answer: "The total investment ranges from ₱500,000 to ₱1,200,000 depending on the package you choose. This includes equipment, initial inventory, training, and setup costs."
  },
  {
    question: "How long does it take to open a franchise?",
    answer: "From application approval to grand opening, it typically takes 2-3 months. This includes site selection, training, setup, and preparation."
  },
  {
    question: "Do I need prior restaurant experience?",
    answer: "No prior experience is required! We provide comprehensive training that covers all aspects of running your franchise, from food preparation to business management."
  },
  {
    question: "What kind of support do you provide?",
    answer: "We offer ongoing support including operations guidance, marketing assistance, supply chain management, and regular business consultations."
  },
  {
    question: "What is the expected return on investment?",
    answer: "While results vary by location and management, most franchisees recover their initial investment within 18-24 months with proper operation."
  },
  {
    question: "Can I own multiple franchises?",
    answer: "Yes! Many of our successful franchisees operate multiple locations. We encourage expansion and provide special support for multi-unit operators."
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Get answers to common questions about our franchise
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-2 border-slate-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-slate-900 pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-[--color-brand] flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

