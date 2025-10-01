const placeholders = [
  { title: "Franchise Store", emoji: "🏪" },
  { title: "Fresh Lechon Manok", emoji: "🍗" },
  { title: "Expert Training", emoji: "👨‍🍳" },
  { title: "Happy Customers", emoji: "😊" },
  { title: "Grand Opening", emoji: "🎉" },
  { title: "Quality Service", emoji: "⭐" },
];

export default function Gallery() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Our Franchise Network
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See our thriving franchises across the Philippines
          </p>
        </div>
        
        {/* Placeholder Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {placeholders.map((item, index) => (
            <div
              key={index}
              className="aspect-square rounded-[--radius-card] bg-gradient-to-br from-slate-200 to-slate-100 flex items-center justify-center hover:scale-105 transition-transform shadow-md"
            >
              <div className="text-6xl">{item.emoji}</div>
            </div>
          ))}
        </div>

        {/* Featured Branch Photo - Full Width */}
        <div className="mt-12">
          <div className="rounded-[--radius-card] overflow-hidden shadow-2xl">
            <img
              src="/044-Linga-Pila-Laguna-2048x1236.png"
              alt="Timya's Lechon Manok - Linga, Pila, Laguna Branch"
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
          <p className="text-center mt-4 text-slate-600 font-medium">
            📍 Timya's Lechon Manok - 044 Linga, Pila, Laguna
          </p>
        </div>
      </div>
    </section>
  );
}

