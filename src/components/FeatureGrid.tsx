const features = [
  {
    icon: "💼",
    title: "Proven Business Model",
    description: "Rapid growth from 1 to 100+ branches since 2020 with a tested franchise system that works."
  },
  {
    icon: "🎓",
    title: "Complete Training",
    description: "Comprehensive training program covering operations, marketing, and management."
  },
  {
    icon: "🤝",
    title: "Ongoing Support",
    description: "Dedicated support team to help you succeed every step of the way."
  },
  {
    icon: "📈",
    title: "Marketing Assistance",
    description: "Proven marketing strategies and materials to help you attract customers."
  },
  {
    icon: "🏪",
    title: "Site Selection Help",
    description: "Expert guidance in choosing the perfect location for your franchise."
  },
  {
    icon: "⚙️",
    title: "Turnkey Setup",
    description: "Complete equipment package and setup assistance for a smooth launch."
  },
];

export default function FeatureGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Why Choose Timya's Franchise?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We provide everything you need to build a successful lechon business
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-[--radius-card] border-2 border-slate-200 hover:border-[--color-brand] hover:shadow-lg transition-all"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

