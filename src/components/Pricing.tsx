const packages = [
  {
    name: "Starter Package",
    features: [
      "Complete equipment package",
      "Initial inventory",
      "7-day training program",
      "Basic marketing materials",
      "Site selection assistance",
      "6 months support"
    ],
    popular: false
  },
  {
    name: "Standard Package",
    features: [
      "Premium equipment package",
      "Initial inventory + supplies",
      "14-day comprehensive training",
      "Full marketing kit & signage",
      "Site selection & design help",
      "12 months support",
      "Social media setup"
    ],
    popular: true
  },
  {
    name: "Premium Package",
    features: [
      "Deluxe equipment package",
      "Premium initial inventory",
      "21-day intensive training",
      "Complete marketing & branding",
      "Full site design & buildout",
      "24 months priority support",
      "Digital marketing campaign",
      "Exclusive territory rights"
    ],
    popular: false
  },
];

export default function Pricing() {
  return (
    <section className="py-20 bg-white">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Franchise Packages
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose the package that fits your investment goals
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-[--radius-card] border-2 ${
                pkg.popular
                  ? "border-[--color-brand] shadow-xl"
                  : "border-slate-200"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[--color-brand] text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {pkg.name}
              </h3>
              <div className="text-lg font-semibold text-[--color-brand] mb-6 pb-4 border-b-2 border-slate-200">
                Contact us for pricing details
              </div>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-[--color-secondary] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`btn w-full ${
                  pkg.popular ? "" : "btn-outline"
                }`}
              >
                Choose Package
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

