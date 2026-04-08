"use client";

import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Shield,
  Truck,
  Wifi,
  Headphones,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "24/7 Beschikbaar",
    description: "Dag en nacht bereikbaar voor noodgevallen op de weg.",
  },
  {
    icon: Truck,
    title: "Snelle Respons",
    description: "Binnen 30 minuten ter plaatse in Paramaribo en omgeving.",
  },
  {
    icon: Shield,
    title: "Professioneel Team",
    description: "Gecertificeerde technici met alle benodigde apparatuur.",
  },
  {
    icon: MapPin,
    title: "Heel Suriname",
    description: "Dekking in heel Suriname, ook op afgelegen locaties.",
  },
];

const assistanceServices = [
  "Pechonderweg hulp",
  "Band verwisseling",
  "Accu starthulp",
  "Brandstof levering",
  "Sleepservice",
  "Noodreparatie",
];

export default function RoadAssistance() {
  return (
    <section
      id="assistance"
      className="py-20 md:py-28 bg-gradient-to-b from-dark to-secondary text-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Wifi size={14} />
            Road Tech Assistance
          </span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            24/7 <span className="text-primary">Road Assistance</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Pech onderweg? Geen zorgen. Ons team staat 24 uur per dag, 7 dagen per
            week voor u klaar.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Features */}
          <div>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all"
                >
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center mb-3">
                    <feature.icon size={20} className="text-primary" />
                  </div>
                  <h4 className="font-bold mb-1">{feature.title}</h4>
                  <p className="text-white/60 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Services list */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Headphones size={18} className="text-accent" />
                Onze Assistance Services
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {assistanceServices.map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-green-400 flex-shrink-0" />
                    <span className="text-white/80 text-sm">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Chat / Contact CTA */}
          <div className="bg-white rounded-3xl p-8 text-dark shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageCircle size={32} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Hulp Nodig?</h3>
              <p className="text-gray-600">
                Neem direct contact op via chat, telefoon of WhatsApp.
              </p>
            </div>

            {/* Quick actions */}
            <div className="space-y-3 mb-6">
              <a
                href="https://wa.me/5978000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-green-50 hover:bg-green-100 rounded-2xl p-4 transition-all group"
              >
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={22} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-dark">WhatsApp Chat</p>
                  <p className="text-sm text-gray-500">Direct antwoord</p>
                </div>
                <ArrowRight
                  size={18}
                  className="text-gray-400 group-hover:text-green-500 transition-colors"
                />
              </a>

              <a
                href="tel:+5978000000"
                className="flex items-center gap-4 bg-blue-50 hover:bg-blue-100 rounded-2xl p-4 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={22} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-dark">Bel Direct</p>
                  <p className="text-sm text-gray-500">+597 800 0000</p>
                </div>
                <ArrowRight
                  size={18}
                  className="text-gray-400 group-hover:text-blue-500 transition-colors"
                />
              </a>

              <button className="flex items-center gap-4 bg-primary/5 hover:bg-primary/10 rounded-2xl p-4 transition-all group w-full text-left">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Headphones size={22} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-dark">Live Chat</p>
                  <p className="text-sm text-gray-500">Chat met een medewerker</p>
                </div>
                <ArrowRight
                  size={18}
                  className="text-gray-400 group-hover:text-primary transition-colors"
                />
              </button>
            </div>

            <p className="text-center text-xs text-gray-400">
              Gemiddelde reactietijd: &lt; 2 minuten
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
