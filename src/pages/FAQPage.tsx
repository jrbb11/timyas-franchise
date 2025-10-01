import FAQ from "../components/FAQ";
import { Link } from "react-router-dom";

const additionalFAQs = [
  {
    category: "Investment & Finances",
    questions: [
      {
        q: "Are there financing options available?",
        a: "We work with several partner banks that offer franchise financing programs. Our team can help connect you with these financial institutions."
      },
      {
        q: "What are the ongoing fees?",
        a: "Franchisees pay a monthly royalty fee of 5% of gross sales and contribute 2% to the national marketing fund."
      },
    ]
  },
  {
    category: "Operations",
    questions: [
      {
        q: "What are the store hours?",
        a: "Most franchises operate from 10 AM to 9 PM daily, but hours can be adjusted based on your location and local market conditions."
      },
      {
        q: "How many staff members do I need?",
        a: "A typical store requires 3-5 staff members, including cooks, cashiers, and service crew. We'll help you determine the right staffing levels during setup."
      },
    ]
  },
  {
    category: "Location & Territory",
    questions: [
      {
        q: "How do you select locations?",
        a: "We analyze foot traffic, demographics, competition, accessibility, and visibility. Our team will work with you to evaluate potential sites."
      },
      {
        q: "Do I get exclusive territory rights?",
        a: "Yes, depending on your package, you'll receive territorial protection to ensure no other Timya's franchise opens too close to your location."
      },
    ]
  },
];

export default function FAQPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-50 to-yellow-50 py-20">
        <div className="container max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-slate-700">
            Everything you need to know about Timya's franchise
          </p>
        </div>
      </section>

      {/* Main FAQ Section */}
      <FAQ />

      {/* Additional FAQs by Category */}
      <section className="py-20 bg-slate-50">
        <div className="container max-w-4xl">
          <div className="space-y-12">
            {additionalFAQs.map((category, idx) => (
              <div key={idx}>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  {category.category}
                </h2>
                <div className="space-y-4">
                  {category.questions.map((item, index) => (
                    <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                      <h3 className="font-semibold text-slate-900 mb-2">
                        {item.q}
                      </h3>
                      <p className="text-slate-600">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Still Have Questions?
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Our franchise team is here to help you with any questions
          </p>
          <Link to="/contact" className="btn">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}

