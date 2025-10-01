import { Link } from "react-router-dom";
import Steps from "../components/Steps";

const benefits = [
  "Proven business model with rapid growth since 2020",
  "100+ successful branches across Luzon and Mindanao",
  "Comprehensive training program",
  "Marketing and promotional support",
  "Exclusive territory protection",
  "Supply chain management assistance",
  "Ongoing operational support",
  "Access to proprietary recipes and systems",
];

const requirements = [
  "Philippine citizenship or valid business permit",
  "Minimum investment capital as per chosen package",
  "Suitable location for the franchise",
  "Commitment to quality and brand standards",
  "Willingness to follow franchise systems",
  "Good business reputation",
];

export default function Franchise() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-50 to-yellow-50 py-20">
        <div className="container max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Franchise Opportunity
          </h1>
          <p className="text-xl text-slate-700 mb-8">
            Join the fastest-growing lechon franchise in the Philippines
          </p>
          <Link to="/contact" className="btn">
            Apply Now
          </Link>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="container max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 text-center">
            Franchise Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
                <svg className="w-6 h-6 text-[--color-brand] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-slate-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20 bg-slate-50">
        <div className="container max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 text-center">
            Franchisee Requirements
          </h2>
          <div className="bg-white p-8 rounded-[--radius-card] shadow-lg">
            <ul className="space-y-4">
              {requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[--color-secondary] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-lg text-slate-700">{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <Steps />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[--color-brand] to-orange-600 text-white">
        <div className="container max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Take the first step towards owning your own Timya's franchise
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center px-10 py-5 rounded-lg font-bold text-xl bg-white text-red-600 border-4 border-white hover:bg-yellow-50 transition-all shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
            Apply for Franchise
          </Link>
        </div>
      </section>
    </div>
  );
}

