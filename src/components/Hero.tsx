"use client";

import { ChevronRight, Zap } from "lucide-react";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background */}
      <HeroBackground />

      <div className="relative max-w-7xl mx-auto px-4 py-32 md:py-40 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 animate-fade-in-up">
            <Zap size={16} className="text-accent" />
            <span className="text-white/90 text-sm font-medium">
              Nr. 1 E-Bike Specialist in Suriname
            </span>
          </div>

          {/* Heading */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Rijd de
            <span className="text-primary"> Toekomst</span>
            <br />
            met ARRA&apos;s
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg md:text-xl text-white/80 max-w-xl mb-8 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            E-bikes, fietsen & bromfietsen. Complete service, onderhoud,
            reparatie en 24/7 road assistance. Alles onder &eacute;&eacute;n dak.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href="#producten"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-2xl shadow-primary/30 hover:shadow-primary/50 hover:scale-105"
            >
              Bekijk Producten
              <ChevronRight size={20} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all"
            >
              Onze Services
            </a>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-4 sm:gap-8 max-w-lg animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            {[
              { value: "500+", label: "Tevreden Klanten" },
              { value: "50+", label: "Modellen" },
              { value: "24/7", label: "Road Assistance" },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="text-2xl sm:text-3xl font-black text-white">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
