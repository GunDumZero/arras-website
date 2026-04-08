import {
  Bike,
  MessageCircle,
  ChevronRight,
} from "lucide-react";

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Bike className="text-white" size={22} />
              </div>
              <div>
                <span className="text-xl font-black">ARRA&apos;s</span>
                <p className="text-[10px] text-white/50 -mt-1">
                  Motorcycle & More
                </p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Uw specialist in e-bikes, fietsen en bromfietsen in Suriname.
              Kwaliteit, service en betrouwbaarheid.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/Arrasmotorcycle"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href="https://wa.me/5978000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-green-500 rounded-lg flex items-center justify-center transition-colors"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold mb-4">Producten</h4>
            <ul className="space-y-2.5">
              {["E-Bikes", "Fietsen", "Bromfietsen", "Accessoires", "Onderdelen"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#producten"
                      className="text-white/60 hover:text-primary text-sm flex items-center gap-1 transition-colors"
                    >
                      <ChevronRight size={14} />
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2.5">
              {[
                "Reparatie",
                "Onderhoud",
                "Garantie Service",
                "Road Assistance",
                "Diagnose",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-white/60 hover:text-primary text-sm flex items-center gap-1 transition-colors"
                  >
                    <ChevronRight size={14} />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-bold mb-4">Informatie</h4>
            <ul className="space-y-2.5">
              {["Over Ons", "Contact", "FAQ", "Garantiebeleid", "Privacybeleid"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#over-ons"
                      className="text-white/60 hover:text-primary text-sm flex items-center gap-1 transition-colors"
                    >
                      <ChevronRight size={14} />
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            &copy; 2024 ARRA&apos;s Motorcycle & More. Alle rechten voorbehouden.
          </p>
          <p className="text-white/30 text-xs">
            Uitkijk, Suriname
          </p>
        </div>
      </div>
    </footer>
  );
}
