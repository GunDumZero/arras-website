"use client";

import { useState } from "react";
import { MessageCircle, X, Send, Phone } from "lucide-react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <>
      {/* Chat window */}
      <div
        className={`fixed bottom-24 right-4 md:right-6 z-50 transition-all duration-300 ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="bg-white rounded-3xl shadow-2xl w-[340px] md:w-[380px] overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-primary-dark p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <MessageCircle size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-bold">ARRA&apos;s Support</p>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-white/70 text-xs">Online</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="p-5 h-64 overflow-y-auto bg-gray-50">
            <div className="space-y-4">
              {/* Bot message */}
              <div className="flex gap-2">
                <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <MessageCircle size={14} className="text-white" />
                </div>
                <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm max-w-[80%]">
                  <p className="text-sm text-gray-700">
                    Welkom bij ARRA&apos;s! 👋 Hoe kunnen wij u helpen?
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <MessageCircle size={14} className="text-white" />
                </div>
                <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm max-w-[80%]">
                  <p className="text-sm text-gray-700 mb-3">Kies een optie:</p>
                  <div className="space-y-2">
                    {[
                      "Product informatie",
                      "Service afspraak",
                      "Road Assistance",
                      "Iets anders",
                    ].map((opt) => (
                      <button
                        key={opt}
                        className="block w-full text-left text-sm bg-primary/5 hover:bg-primary/10 text-primary font-medium px-3 py-2 rounded-xl transition-colors"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-100 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Typ uw bericht..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm"
              />
              <button className="w-10 h-10 bg-primary hover:bg-primary-dark text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0">
                <Send size={16} />
              </button>
            </div>
            <div className="flex items-center justify-center gap-4 mt-3">
              <a
                href="https://wa.me/5978000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-green-500 transition-colors"
              >
                <MessageCircle size={12} />
                WhatsApp
              </a>
              <a
                href="tel:+5978000000"
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-blue-500 transition-colors"
              >
                <Phone size={12} />
                Bel ons
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-4 md:right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 ${
          isOpen
            ? "bg-gray-800 hover:bg-gray-700"
            : "bg-primary hover:bg-primary-dark chat-pulse"
        }`}
      >
        {isOpen ? (
          <X size={22} className="text-white" />
        ) : (
          <MessageCircle size={22} className="text-white" />
        )}
      </button>
    </>
  );
}
