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

        {/* Featured Branch Photo - Full Width */}
        <div>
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

