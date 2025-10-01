import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="container max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="aspect-square rounded-[--radius-card] bg-gradient-to-br from-[--color-brand] to-orange-600 shadow-2xl flex items-center justify-center p-8">
              <img 
                src="/timyashig.webp" 
                alt="Timya's Lechon Manok - Bringing Families Together" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              About Timya's
            </h2>
            <h3 className="text-xl font-semibold text-[--color-brand]">
              Bringing Families Together with Every Bite
            </h3>
            <p className="text-lg text-slate-700 leading-relaxed">
              Timya's Lechon Manok is a fast-growing food brand in the Philippines, committed to delivering high-quality, delicious, and freshly grilled lechon manok. Since our establishment in <strong>2020</strong>, we have rapidly expanded across Luzon and Mindanao, building a strong reputation for taste, quality, and exceptional customer service.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              As a franchise company, Timya's offers a lucrative business opportunity for aspiring entrepreneurs, allowing them to be part of a brand that Filipinos trust and love.
            </p>
            <div className="bg-slate-50 p-6 rounded-lg">
              <p className="text-slate-700 leading-relaxed mb-4">
                <strong>Timya's Lechon Manok was inspired by the founders' daughter, Artiemyst</strong>, whose name means "Gift of God." The first branch was established in <strong>Barangay Bayabas, Cagayan de Oro City</strong>, in September 2020. Within the same year, four additional branches opened in the city, marking the beginning of our rapid expansion.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Today, Timya's operates <strong className="text-[--color-brand]">100+ branches</strong> across Luzon and Mindanao, with continuous plans for further growth. We have successfully ventured into franchising and distributorship, making our brand more accessible to communities across the country.
              </p>
            </div>
            <div>
              <Link to="/our-story" className="btn">
                Read Our Full Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

