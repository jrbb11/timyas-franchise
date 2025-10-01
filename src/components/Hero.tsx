import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-red-50 to-yellow-50 overflow-hidden">
      <div className="container max-w-7xl py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-[--color-accent] text-slate-900 px-4 py-2 rounded-full font-semibold mb-2">
              No. 1 Lechon Manok Franchise in the Philippines
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Start Your Own{" "}
              <span className="text-[--color-brand]">Timya's Lechon Manok</span>{" "}
              Franchise
            </h1>
            <p className="text-2xl font-semibold text-[--color-brand] italic">
              "Mas Masaya ang Pamilya pag may Timya's sa mesa!"
            </p>
            <p className="text-lg md:text-xl text-slate-700">
              Join the fastest-growing lechon franchise in the Philippines. High-quality, delicious, freshly grilled lechon manok that Filipinos trust and love.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/franchise" className="btn text-center">
                View Franchise Packages
              </Link>
              <Link to="/contact" className="btn btn-outline text-center">
                Contact Us
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[--color-brand]">100+</div>
                <div className="text-sm text-slate-600">Branches</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[--color-brand]">2020</div>
                <div className="text-sm text-slate-600">Established</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[--color-brand]">Luzon & Mindanao</div>
                <div className="text-sm text-slate-600">Coverage</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[--radius-card] overflow-hidden shadow-2xl">
              <img 
                src="/2023_0925_20270700-1.jpg" 
                alt="Timya's Lechon Manok Franchise Store" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

