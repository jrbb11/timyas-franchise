const steps = [
  {
    number: 1,
    title: "Submit Application",
    description: "Fill out our franchise application form with your details and business goals."
  },
  {
    number: 2,
    title: "Initial Meeting",
    description: "Meet with our franchise team to discuss the opportunity and answer your questions."
  },
  {
    number: 3,
    title: "Site Selection",
    description: "Work with our experts to find and approve the perfect location for your franchise."
  },
  {
    number: 4,
    title: "Training & Setup",
    description: "Complete our comprehensive training program and get your store set up."
  },
  {
    number: 5,
    title: "Grand Opening",
    description: "Launch your franchise with our marketing support and ongoing assistance."
  },
];

export default function Steps() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            How to Get Started
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Simple steps to launch your Timya's franchise
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative flex gap-6 pb-12 last:pb-0">
              {/* Timeline line */}
              {index !== steps.length - 1 && (
                <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-[--color-brand]/30" />
              )}
              {/* Number badge */}
              <div className="flex-shrink-0 w-12 h-12 bg-[--color-brand] text-white rounded-full flex items-center justify-center font-bold text-xl z-10">
                {step.number}
              </div>
              {/* Content */}
              <div className="flex-grow pb-4">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

