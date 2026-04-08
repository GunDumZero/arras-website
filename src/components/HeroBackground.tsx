"use client";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1a] via-[#0d1b2a] to-[#1a1030]" />

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 hero-bg-shift opacity-60" />

      {/* Grid pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Animated road with perspective */}
      <svg
        className="absolute bottom-0 left-0 w-full h-[45%] opacity-20"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        {/* Road surface */}
        <path
          d="M-100 400 L500 180 L940 180 L1540 400Z"
          fill="url(#roadGradient)"
          className="road-surface"
        />
        {/* Center line - dashed, animated */}
        <line
          x1="720" y1="180" x2="720" y2="400"
          stroke="#f77f00" strokeWidth="3" strokeDasharray="20 30"
          className="road-dash"
        />
        {/* Left lane line */}
        <line
          x1="500" y1="180" x2="100" y2="400"
          stroke="white" strokeWidth="1.5" strokeDasharray="15 25" opacity="0.4"
          className="road-dash"
        />
        {/* Right lane line */}
        <line
          x1="940" y1="180" x2="1340" y2="400"
          stroke="white" strokeWidth="1.5" strokeDasharray="15 25" opacity="0.4"
          className="road-dash"
        />
        <defs>
          <linearGradient id="roadGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d3557" stopOpacity="0" />
            <stop offset="40%" stopColor="#1d3557" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1d3557" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </svg>

      {/* E-Bike rider 1 - large, riding right */}
      <div className="absolute bottom-[18%] right-[8%] ebike-ride-1 opacity-[0.15] hidden md:block">
        <svg width="280" height="180" viewBox="0 0 280 180" fill="none">
          {/* Rear wheel */}
          <circle cx="70" cy="135" r="38" stroke="white" strokeWidth="2.5" />
          <circle cx="70" cy="135" r="5" fill="white" opacity="0.5" />
          {/* Spokes */}
          <line x1="70" y1="97" x2="70" y2="173" stroke="white" strokeWidth="0.5" opacity="0.3" />
          <line x1="32" y1="135" x2="108" y2="135" stroke="white" strokeWidth="0.5" opacity="0.3" />
          {/* Front wheel */}
          <circle cx="210" cy="135" r="38" stroke="white" strokeWidth="2.5" />
          <circle cx="210" cy="135" r="5" fill="white" opacity="0.5" />
          <line x1="210" y1="97" x2="210" y2="173" stroke="white" strokeWidth="0.5" opacity="0.3" />
          <line x1="172" y1="135" x2="248" y2="135" stroke="white" strokeWidth="0.5" opacity="0.3" />
          {/* Frame */}
          <path d="M70 135L120 70L175 135L210 135" stroke="white" strokeWidth="3" strokeLinejoin="round" />
          <path d="M70 135L120 135" stroke="white" strokeWidth="3" />
          <path d="M120 70L155 70" stroke="white" strokeWidth="3" />
          {/* Fork */}
          <path d="M175 135L165 70" stroke="white" strokeWidth="3" />
          {/* Handlebars */}
          <path d="M155 70L165 58L180 55" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          {/* Seat */}
          <path d="M112 65L128 65" stroke="white" strokeWidth="4" strokeLinecap="round" />
          {/* Battery pack on frame */}
          <rect x="95" y="90" width="40" height="14" rx="3" fill="white" opacity="0.25" />
          {/* Lightning bolt on battery */}
          <path d="M112 92L108 97L114 97L110 102" stroke="#f77f00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Rider body */}
          <circle cx="125" cy="35" r="12" fill="white" opacity="0.5" /> {/* Head/helmet */}
          <path d="M125 47L125 75" stroke="white" strokeWidth="2.5" /> {/* Body */}
          <path d="M125 55L165 58" stroke="white" strokeWidth="2" /> {/* Arms */}
          <path d="M125 75L110 105" stroke="white" strokeWidth="2" /> {/* Leg back */}
          <path d="M125 75L140 105" stroke="white" strokeWidth="2" /> {/* Leg front */}
          {/* Speed lines */}
          <line x1="15" y1="100" x2="-15" y2="100" stroke="white" strokeWidth="1.5" opacity="0.4" className="speed-line-1" />
          <line x1="20" y1="120" x2="-20" y2="120" stroke="white" strokeWidth="1" opacity="0.3" className="speed-line-2" />
          <line x1="10" y1="140" x2="-25" y2="140" stroke="white" strokeWidth="1.5" opacity="0.35" className="speed-line-3" />
          <line x1="25" y1="85" x2="-5" y2="85" stroke="white" strokeWidth="1" opacity="0.25" className="speed-line-1" />
          <line x1="18" y1="155" x2="-10" y2="155" stroke="white" strokeWidth="1" opacity="0.3" className="speed-line-2" />
        </svg>
      </div>

      {/* E-Bike rider 2 - smaller, further back */}
      <div className="absolute bottom-[30%] right-[30%] ebike-ride-2 opacity-[0.08] hidden lg:block">
        <svg width="160" height="100" viewBox="0 0 280 180" fill="none">
          <circle cx="70" cy="135" r="38" stroke="white" strokeWidth="3" />
          <circle cx="70" cy="135" r="5" fill="white" opacity="0.5" />
          <circle cx="210" cy="135" r="38" stroke="white" strokeWidth="3" />
          <circle cx="210" cy="135" r="5" fill="white" opacity="0.5" />
          <path d="M70 135L120 70L175 135L210 135" stroke="white" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M70 135L120 135" stroke="white" strokeWidth="3.5" />
          <path d="M120 70L155 70" stroke="white" strokeWidth="3.5" />
          <path d="M175 135L165 70" stroke="white" strokeWidth="3.5" />
          <path d="M155 70L165 58L180 55" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <path d="M112 65L128 65" stroke="white" strokeWidth="5" strokeLinecap="round" />
          <circle cx="125" cy="35" r="12" fill="white" opacity="0.5" />
          <path d="M125 47L125 75" stroke="white" strokeWidth="3" />
          <path d="M125 55L165 58" stroke="white" strokeWidth="2.5" />
          <path d="M125 75L110 105" stroke="white" strokeWidth="2.5" />
          <path d="M125 75L140 105" stroke="white" strokeWidth="2.5" />
        </svg>
      </div>

      {/* Scooter silhouette - left side */}
      <div className="absolute bottom-[14%] left-[5%] scooter-ride opacity-[0.1] hidden md:block">
        <svg width="220" height="150" viewBox="0 0 220 150" fill="none">
          {/* Rear wheel */}
          <circle cx="45" cy="115" r="30" stroke="white" strokeWidth="2.5" />
          <circle cx="45" cy="115" r="4" fill="white" opacity="0.5" />
          {/* Front wheel */}
          <circle cx="175" cy="115" r="30" stroke="white" strokeWidth="2.5" />
          <circle cx="175" cy="115" r="4" fill="white" opacity="0.5" />
          {/* Body/frame */}
          <path d="M45 115L55 75L90 60L140 60L160 45" stroke="white" strokeWidth="3" strokeLinejoin="round" fill="none" />
          <path d="M140 60L175 115" stroke="white" strokeWidth="3" />
          {/* Seat */}
          <path d="M75 58L115 55" stroke="white" strokeWidth="6" strokeLinecap="round" />
          {/* Body panel */}
          <path d="M60 85L55 75L90 60L130 60L140 75L125 95L70 95Z" fill="white" opacity="0.08" stroke="white" strokeWidth="1.5" />
          {/* Headlight */}
          <circle cx="165" cy="42" r="5" fill="#f77f00" opacity="0.6" />
          <circle cx="165" cy="42" r="8" fill="#f77f00" opacity="0.15" className="headlight-glow" />
          {/* Handlebar */}
          <path d="M160 45L165 35L175 30" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          {/* Rider */}
          <circle cx="100" cy="28" r="11" fill="white" opacity="0.4" />
          <path d="M100 39L100 60" stroke="white" strokeWidth="2.5" />
          <path d="M100 48L160 42" stroke="white" strokeWidth="2" />
          {/* Speed lines */}
          <line x1="-5" y1="80" x2="-30" y2="80" stroke="white" strokeWidth="1.5" opacity="0.3" className="speed-line-2" />
          <line x1="0" y1="100" x2="-25" y2="100" stroke="white" strokeWidth="1" opacity="0.25" className="speed-line-3" />
          <line x1="-10" y1="65" x2="-30" y2="65" stroke="white" strokeWidth="1" opacity="0.2" className="speed-line-1" />
        </svg>
      </div>

      {/* Floating particles - energy/electric dots */}
      <div className="particle particle-1" />
      <div className="particle particle-2" />
      <div className="particle particle-3" />
      <div className="particle particle-4" />
      <div className="particle particle-5" />
      <div className="particle particle-6" />
      <div className="particle particle-7" />
      <div className="particle particle-8" />

      {/* Floating e-bike icons - small scattered */}
      <svg className="absolute top-[15%] right-[15%] float-icon-1 opacity-[0.06]" width="60" height="40" viewBox="0 0 120 80" fill="none">
        <circle cx="25" cy="55" r="16" stroke="white" strokeWidth="2" />
        <circle cx="95" cy="55" r="16" stroke="white" strokeWidth="2" />
        <path d="M25 55L50 25L70 55L95 55" stroke="white" strokeWidth="2" />
        <path d="M50 25L65 25" stroke="white" strokeWidth="2" />
        <path d="M42 22L38 28L44 28L40 34" stroke="#e63946" strokeWidth="1.5" />
      </svg>

      <svg className="absolute top-[45%] right-[5%] float-icon-2 opacity-[0.05]" width="45" height="30" viewBox="0 0 120 80" fill="none">
        <circle cx="25" cy="55" r="16" stroke="white" strokeWidth="2.5" />
        <circle cx="95" cy="55" r="16" stroke="white" strokeWidth="2.5" />
        <path d="M25 55L50 25L70 55L95 55" stroke="white" strokeWidth="2.5" />
        <path d="M50 25L65 25" stroke="white" strokeWidth="2.5" />
      </svg>

      <svg className="absolute top-[70%] left-[25%] float-icon-3 opacity-[0.04]" width="50" height="35" viewBox="0 0 120 80" fill="none">
        <circle cx="25" cy="55" r="16" stroke="white" strokeWidth="2.5" />
        <circle cx="95" cy="55" r="16" stroke="white" strokeWidth="2.5" />
        <path d="M25 55L50 25L70 55L95 55" stroke="white" strokeWidth="2.5" />
        <path d="M50 25L65 25" stroke="white" strokeWidth="2.5" />
      </svg>

      {/* Lightning/energy streaks */}
      <svg className="absolute top-[20%] right-[25%] energy-bolt-1 opacity-[0.08]" width="30" height="50" viewBox="0 0 30 50">
        <path d="M18 0L8 20H18L10 50L25 18H14L22 0Z" fill="#f77f00" />
      </svg>
      <svg className="absolute top-[60%] right-[12%] energy-bolt-2 opacity-[0.06]" width="20" height="35" viewBox="0 0 30 50">
        <path d="M18 0L8 20H18L10 50L25 18H14L22 0Z" fill="#e63946" />
      </svg>
      <svg className="absolute top-[35%] left-[8%] energy-bolt-3 opacity-[0.05]" width="25" height="40" viewBox="0 0 30 50">
        <path d="M18 0L8 20H18L10 50L25 18H14L22 0Z" fill="#f77f00" />
      </svg>

      {/* Glowing orbs */}
      <div className="absolute top-[10%] right-[20%] w-80 h-80 bg-primary/15 rounded-full blur-[100px] glow-pulse-1" />
      <div className="absolute bottom-[15%] left-[5%] w-96 h-96 bg-accent/8 rounded-full blur-[120px] glow-pulse-2" />
      <div className="absolute top-[50%] right-[40%] w-64 h-64 bg-[#457b9d]/10 rounded-full blur-[80px] glow-pulse-3" />

      {/* Horizontal speed streaks */}
      <div className="speed-streak speed-streak-1" />
      <div className="speed-streak speed-streak-2" />
      <div className="speed-streak speed-streak-3" />
      <div className="speed-streak speed-streak-4" />
      <div className="speed-streak speed-streak-5" />
    </div>
  );
}
