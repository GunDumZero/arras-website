"use client";

import {
  Zap,
  Bike,
  Gauge,
  Star,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

const categories = [
  {
    title: "E-Bikes",
    description: "Elektrische fietsen met krachtige motoren voor een moeiteloze rit door Suriname.",
    icon: Zap,
    color: "from-primary to-red-600",
    gradient: "from-[#e63946] via-[#c1121f] to-[#780000]",
    features: ["Tot 100km bereik", "250W-750W motor", "LCD display"],
    priceFrom: "SRD 8.500",
    badge: "Populair",
  },
  {
    title: "Fietsen",
    description: "Stads- en mountainbikes voor elke gelegenheid. Duurzaam en comfortabel.",
    icon: Bike,
    color: "from-secondary to-blue-700",
    gradient: "from-[#1d3557] via-[#457b9d] to-[#1d3557]",
    features: ["Aluminium frame", "Shimano versnelling", "LED verlichting"],
    priceFrom: "SRD 2.500",
    badge: null,
  },
  {
    title: "Bromfietsen",
    description: "Betrouwbare bromfietsen en scooters voor dagelijks transport en werkverkeer.",
    icon: Gauge,
    color: "from-accent to-orange-600",
    gradient: "from-[#f77f00] via-[#e36414] to-[#9a031e]",
    features: ["Zuinig verbruik", "Automatisch", "Groot opbergvak"],
    priceFrom: "SRD 5.000",
    badge: "Nieuw",
  },
];

const featuredProducts = [
  {
    name: "E-City Pro 500",
    category: "E-Bike",
    price: "SRD 12.500",
    gradient: "from-[#2d1b3d] to-[#e63946]",
    rating: 5,
  },
  {
    name: "Mountain Trail X",
    category: "Fiets",
    price: "SRD 4.200",
    gradient: "from-[#1d3557] to-[#457b9d]",
    rating: 4,
  },
  {
    name: "Urban Scooter 125",
    category: "Bromfiets",
    price: "SRD 7.800",
    gradient: "from-[#0d1b2a] to-[#f77f00]",
    rating: 5,
  },
  {
    name: "E-Fold Compact",
    category: "E-Bike",
    price: "SRD 9.900",
    gradient: "from-[#780000] to-[#c1121f]",
    rating: 4,
  },
];

function BikeIllustration({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="55" r="18" stroke="white" strokeWidth="2" opacity="0.4" />
      <circle cx="90" cy="55" r="18" stroke="white" strokeWidth="2" opacity="0.4" />
      <path d="M30 55L50 30L70 55L90 55" stroke="white" strokeWidth="2" opacity="0.5" />
      <path d="M50 30L65 30" stroke="white" strokeWidth="2" opacity="0.5" />
      <circle cx="30" cy="55" r="3" fill="white" opacity="0.6" />
      <circle cx="90" cy="55" r="3" fill="white" opacity="0.6" />
    </svg>
  );
}

export default function Products() {
  return (
    <section id="producten" className="py-20 md:py-28 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Ons Assortiment
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-dark mb-4">
            Ontdek Onze <span className="text-primary">Producten</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Van elektrische fietsen tot bromfietsen — wij hebben het perfecte
            vervoermiddel voor u.
          </p>
        </div>

        {/* Category cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm card-hover"
            >
              {/* Image placeholder with gradient */}
              <div className="relative h-56 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} transition-transform duration-500 group-hover:scale-110`}
                />
                <BikeIllustration className="absolute inset-0 w-full h-full p-6 opacity-30" />
                {cat.badge && (
                  <span className="absolute top-4 right-4 bg-white text-dark px-3 py-1 rounded-full text-xs font-bold shadow-md">
                    {cat.badge}
                  </span>
                )}
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <cat.icon className="text-white" size={24} />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-dark mb-2">{cat.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{cat.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {cat.features.map((f) => (
                    <span
                      key={f}
                      className="bg-light-gray text-gray-700 px-3 py-1 rounded-lg text-xs font-medium"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500">Vanaf</p>
                    <p className="text-lg font-bold text-dark">{cat.priceFrom}</p>
                  </div>
                  <button className="inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all">
                    Bekijk <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured products */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-dark mb-8 text-center">
            Uitgelichte Modellen
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.name}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm card-hover"
              >
                <div className="relative h-40 md:h-48 overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${product.gradient} transition-transform duration-500 group-hover:scale-110`}
                  />
                  <BikeIllustration className="absolute inset-0 w-full h-full p-4 opacity-20" />
                  <span className="absolute top-3 left-3 bg-primary/90 text-white text-[10px] font-bold px-2 py-1 rounded-lg">
                    {product.category}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-dark text-sm md:text-base mb-1">
                    {product.name}
                  </h4>
                  <div className="flex items-center gap-0.5 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={
                          i < product.rating
                            ? "text-accent fill-accent"
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-primary text-sm md:text-base">
                      {product.price}
                    </p>
                    <button className="w-8 h-8 bg-primary/10 hover:bg-primary hover:text-white text-primary rounded-lg flex items-center justify-center transition-all">
                      <ShoppingCart size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA to full shop */}
          <div className="text-center mt-10">
            <a
              href="/shop"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105"
            >
              Bekijk Alle Producten & Onderdelen
              <ArrowRight size={20} />
            </a>
            <p className="text-gray-500 text-sm mt-3">
              50+ producten &middot; E-bikes, fietsen, bromfietsen &middot; Onderdelen &middot; Accessoires
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
