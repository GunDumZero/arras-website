"use client";

import { Award, Users, MapPin, Heart, CheckCircle2 } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Klanten" },
  { icon: Award, value: "10+", label: "Jaar Ervaring" },
  { icon: MapPin, value: "Uitkijk", label: "Suriname" },
  { icon: Heart, value: "100%", label: "Passie" },
];

export default function About() {
  return (
    <section id="over-ons" className="py-20 md:py-28 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <div className="h-80 md:h-[500px] bg-gradient-to-br from-[#1d3557] via-[#457b9d] to-[#0d1b2a] flex items-center justify-center">
                <svg viewBox="0 0 200 160" fill="none" className="w-48 h-48 opacity-20">
                  <circle cx="50" cy="110" r="35" stroke="white" strokeWidth="3" />
                  <circle cx="150" cy="110" r="35" stroke="white" strokeWidth="3" />
                  <path d="M50 110L85 45L120 110L150 110" stroke="white" strokeWidth="3" />
                  <path d="M85 45L115 45" stroke="white" strokeWidth="3" />
                  <circle cx="50" cy="110" r="6" fill="white" opacity="0.5" />
                  <circle cx="150" cy="110" r="6" fill="white" opacity="0.5" />
                  <path d="M75 25L95 25" stroke="white" strokeWidth="2" opacity="0.4" />
                  <path d="M85 15L85 35" stroke="white" strokeWidth="2" opacity="0.4" />
                </svg>
              </div>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 md:right-8 bg-white rounded-2xl shadow-xl p-5 max-w-[220px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Award size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-bold text-dark text-lg">10+</p>
                  <p className="text-xs text-gray-500">Jaar Ervaring</p>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Betrouwbare service sinds de oprichting
              </p>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Over Ons
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-dark mb-6 leading-tight">
              Uw Betrouwbare Partner voor{" "}
              <span className="text-primary">Tweewielers</span> in Suriname
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              ARRA&apos;s Motorcycle & More is al jaren d&eacute; specialist in
              e-bikes, fietsen en bromfietsen in Suriname. Vanuit onze werkplaats
              in Uitkijk bieden wij topkwaliteit producten en service.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Ons team van ervaren technici staat garant voor vakkundig advies,
              professionele reparatie en betrouwbaar onderhoud. Met onze 24/7 road
              assistance service bent u altijd verzekerd van hulp onderweg.
            </p>

            {/* Key points */}
            <div className="space-y-3 mb-8">
              {[
                "Gecertificeerde technici met jarenlange ervaring",
                "Originele onderdelen en kwaliteitsgarantie",
                "Persoonlijke service en deskundig advies",
                "24/7 road tech assistance in heel Suriname",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-primary flex-shrink-0 mt-0.5"
                  />
                  <span className="text-gray-700">{point}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon
                    size={20}
                    className="text-primary mx-auto mb-1"
                  />
                  <p className="text-xl font-black text-dark">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
