"use client";

import {
  Wrench,
  Cog,
  ShieldCheck,
  Package,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Package,
    title: "Onderdelen",
    description:
      "Originele en aftermarket onderdelen voor alle merken. Snelle levering en deskundig advies.",
    features: ["OEM onderdelen", "Aftermarket opties", "Snelle levering", "Alle merken"],
    color: "bg-blue-50 text-blue-600",
    iconBg: "bg-blue-100",
  },
  {
    icon: Wrench,
    title: "Reparatie",
    description:
      "Professionele reparatie door gecertificeerde technici. Van kleine fixes tot complete revisies.",
    features: ["Diagnose", "Frame reparatie", "Motor revisie", "Elektronica"],
    color: "bg-red-50 text-red-600",
    iconBg: "bg-red-100",
  },
  {
    icon: Cog,
    title: "Onderhoud",
    description:
      "Preventief onderhoud houdt uw voertuig in topconditie. Maak vandaag nog een afspraak.",
    features: ["Beurt service", "Banden service", "Rem controle", "Ketting onderhoud"],
    color: "bg-orange-50 text-orange-600",
    iconBg: "bg-orange-100",
  },
  {
    icon: ShieldCheck,
    title: "Garantie Service",
    description:
      "Uitgebreide garantie op al onze producten en diensten. U rijdt zorgeloos.",
    features: ["12 maanden garantie", "Gratis controle", "Vervanging", "Ondersteuning"],
    color: "bg-green-50 text-green-600",
    iconBg: "bg-green-100",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-secondary/10 text-secondary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Onze Services
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-dark mb-4">
            Complete <span className="text-primary">Service</span> & Onderhoud
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Van onderdelen tot reparatie — ons team van experts staat voor u klaar.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white border border-gray-100 rounded-3xl p-6 card-hover hover:border-primary/20"
            >
              <div
                className={`w-14 h-14 ${service.iconBg} rounded-2xl flex items-center justify-center mb-5`}
              >
                <service.icon className={service.color.split(" ")[1]} size={28} />
              </div>
              <h3 className="text-xl font-bold text-dark mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle2
                      size={14}
                      className="text-green-500 flex-shrink-0"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <button className="mt-5 inline-flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                Meer info <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="relative bg-gradient-to-r from-secondary to-dark rounded-3xl overflow-hidden p-8 md:p-12">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock size={20} className="text-accent" />
                <span className="text-accent font-semibold text-sm">
                  Maak een Afspraak
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Boek uw service vandaag nog
              </h3>
              <p className="text-white/70 max-w-md">
                Plan eenvoudig een afspraak voor onderhoud of reparatie. Wij maken
                tijd voor u.
              </p>
            </div>
            <a
              href="#contact"
              className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:scale-105 whitespace-nowrap"
            >
              Plan Afspraak
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
