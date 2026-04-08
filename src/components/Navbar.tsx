"use client";

import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Phone,
  Bike,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Shop", href: "/shop" },
  { name: "Services", href: "#services" },
  { name: "Road Assistance", href: "#assistance" },
  { name: "Over Ons", href: "#over-ons" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      {/* Top bar */}
      <div
        className={`transition-all duration-300 overflow-hidden ${
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="bg-dark text-white text-xs py-2">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
            <span>Uitkijk, Suriname</span>
            <a href="tel:+5978000000" className="flex items-center gap-1 hover:text-accent transition-colors">
              <Phone size={12} />
              <span>+597 800 0000</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-xl flex items-center justify-center group-hover:bg-primary-dark transition-colors">
              <Bike className="text-white" size={24} />
            </div>
            <div>
              <span
                className={`text-xl md:text-2xl font-black tracking-tight transition-colors ${
                  scrolled ? "text-dark" : "text-white"
                }`}
              >
                ARRA&apos;s
              </span>
              <p
                className={`text-[10px] md:text-xs font-medium -mt-1 transition-colors ${
                  scrolled ? "text-gray-500" : "text-white/70"
                }`}
              >
                Motorcycle & More
              </p>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary ${
                  scrolled ? "text-gray-700" : "text-white/90 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40"
            >
              <Phone size={16} />
              Bel Ons
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled ? "text-dark hover:bg-gray-100" : "text-white hover:bg-white/10"
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t shadow-xl px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-primary/10 hover:text-primary transition-all"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block text-center bg-primary text-white px-4 py-3 rounded-xl font-semibold mt-3"
          >
            Bel Ons Nu
          </a>
        </div>
      </div>
    </nav>
  );
}
