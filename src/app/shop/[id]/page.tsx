"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronRight,
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  Phone,
  MessageCircle,
  CheckCircle2,
  Zap,
  Package,
  RotateCcw,
  Clock,
  Minus,
  Plus,
} from "lucide-react";
import {
  products,
  categoryLabels,
  type Product,
} from "@/data/products";

function BikeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 80" fill="none">
      <circle cx="30" cy="55" r="18" stroke="white" strokeWidth="2" opacity="0.4" />
      <circle cx="90" cy="55" r="18" stroke="white" strokeWidth="2" opacity="0.4" />
      <path d="M30 55L50 30L70 55L90 55" stroke="white" strokeWidth="2" opacity="0.5" />
      <path d="M50 30L65 30" stroke="white" strokeWidth="2" opacity="0.5" />
      <circle cx="30" cy="55" r="3" fill="white" opacity="0.6" />
      <circle cx="90" cy="55" r="3" fill="white" opacity="0.6" />
    </svg>
  );
}

function formatPrice(price: number) {
  return `SRD ${price.toLocaleString("nl-NL")}`;
}

function RelatedCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100"
    >
      <div className="relative h-36 md:h-44 overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${product.gradient} transition-transform duration-500 group-hover:scale-110`}
        />
        <BikeIcon className="absolute inset-0 w-full h-full p-5 opacity-20" />
        {product.tag && (
          <span
            className={`absolute top-3 left-3 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg ${
              product.tag === "nieuw"
                ? "bg-green-500"
                : product.tag === "populair"
                ? "bg-primary"
                : product.tag === "aanbieding"
                ? "bg-accent"
                : "bg-gray-500"
            }`}
          >
            {product.tag.charAt(0).toUpperCase() + product.tag.slice(1)}
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-[10px] text-gray-400 font-medium uppercase">
          {categoryLabels[product.category]}
        </p>
        <h4 className="font-bold text-dark text-sm mb-1 line-clamp-1">{product.name}</h4>
        <div className="flex items-center gap-0.5 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={10}
              className={i < product.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}
            />
          ))}
          <span className="text-[10px] text-gray-400 ml-1">({product.reviews})</span>
        </div>
        <p className="font-bold text-primary text-sm">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"specs" | "beschrijving" | "reviews">("specs");
  const [liked, setLiked] = useState(false);

  const product = useMemo(() => products.find((p) => p.id === id), [id]);

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-light-gray flex items-center justify-center">
        <div className="text-center">
          <Package size={64} className="text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-dark mb-2">Product niet gevonden</h1>
          <p className="text-gray-500 mb-6">Dit product bestaat niet of is niet meer beschikbaar.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold"
          >
            <ArrowLeft size={18} />
            Terug naar Shop
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-light-gray">
      {/* Header bar */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/shop"
            className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors text-sm font-medium"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Terug naar Shop</span>
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="text-white" size={16} />
            </div>
            <span className="font-black text-dark">ARRA&apos;s</span>
          </Link>
          <div className="flex items-center gap-2">
            <a
              href="https://wa.me/5978000000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-green-50 text-green-600 rounded-lg flex items-center justify-center hover:bg-green-100 transition-colors"
            >
              <MessageCircle size={16} />
            </a>
            <a
              href="tel:+5978000000"
              className="w-9 h-9 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-100 transition-colors"
            >
              <Phone size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-1.5 text-xs text-gray-400 flex-wrap">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <ChevronRight size={12} />
          <Link
            href={`/shop?cat=${product.category}`}
            className="hover:text-primary transition-colors"
          >
            {categoryLabels[product.category]}
          </Link>
          <ChevronRight size={12} />
          <span className="text-gray-600">{product.name}</span>
        </div>
      </div>

      {/* Product section */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Product image */}
          <div className="relative rounded-3xl overflow-hidden shadow-lg">
            <div className={`bg-gradient-to-br ${product.gradient} aspect-square flex items-center justify-center relative`}>
              <BikeIcon className="w-2/3 h-2/3 opacity-20" />

              {/* Tags */}
              <div className="absolute top-5 left-5 flex flex-col gap-2">
                {product.tag && (
                  <span
                    className={`text-white text-xs font-bold px-3 py-1.5 rounded-xl ${
                      product.tag === "nieuw"
                        ? "bg-green-500"
                        : product.tag === "populair"
                        ? "bg-primary"
                        : product.tag === "aanbieding"
                        ? "bg-accent"
                        : "bg-gray-500"
                    }`}
                  >
                    {product.tag.charAt(0).toUpperCase() + product.tag.slice(1)}
                  </span>
                )}
                {discount > 0 && (
                  <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                    -{discount}%
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="absolute top-5 right-5 flex flex-col gap-2">
                <button
                  onClick={() => setLiked(!liked)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    liked ? "bg-primary text-white" : "bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
                  }`}
                >
                  <Heart size={18} fill={liked ? "white" : "none"} />
                </button>
                <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white hover:bg-white/30 transition-all">
                  <Share2 size={18} />
                </button>
              </div>

              {/* Category badge */}
              <span className="absolute bottom-5 left-5 bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-xl">
                {categoryLabels[product.category]}
              </span>
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col">
            {/* Title & rating */}
            <div className="mb-4">
              <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-2">
                {categoryLabels[product.category]}
              </p>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-dark mb-3">
                {product.name}
              </h1>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < product.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">
                  {product.rating}/5 ({product.reviews} reviews)
                </span>
                {product.inStock && (
                  <span className="flex items-center gap-1 text-green-600 text-sm font-medium">
                    <CheckCircle2 size={14} />
                    Op voorraad
                  </span>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="bg-white rounded-2xl p-5 mb-5 shadow-sm border border-gray-100">
              <div className="flex items-end gap-3 mb-1">
                <span className="text-3xl md:text-4xl font-black text-primary">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through mb-1">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              {discount > 0 && (
                <p className="text-sm text-green-600 font-medium">
                  U bespaart {formatPrice(product.originalPrice! - product.price)} ({discount}%)
                </p>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            {/* Quick specs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.specs.map((s) => (
                <span
                  key={s}
                  className="bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-xl text-sm font-medium"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Quantity & Add to cart */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-12 h-12 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 h-12 flex items-center justify-center font-bold text-dark border-x border-gray-200">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-12 h-12 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button className="flex-1 bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-bold text-lg transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 flex items-center justify-center gap-2">
                <ShoppingCart size={20} />
                In Winkelwagen
              </button>
            </div>

            {/* WhatsApp order */}
            <a
              href={`https://wa.me/5978000000?text=Hallo, ik ben geïnteresseerd in: ${product.name} (${formatPrice(product.price)}) - Aantal: ${qty}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-all mb-6"
            >
              <MessageCircle size={18} />
              Bestel via WhatsApp
            </a>

            {/* Trust badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Truck, label: "Gratis Bezorging", sub: "In Paramaribo" },
                { icon: Shield, label: "Garantie", sub: "12 maanden" },
                { icon: RotateCcw, label: "Retour", sub: "14 dagen" },
                { icon: Clock, label: "Snelle Levering", sub: "1-3 werkdagen" },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="bg-white border border-gray-100 rounded-xl p-3 text-center shadow-sm"
                >
                  <badge.icon size={18} className="text-primary mx-auto mb-1" />
                  <p className="text-xs font-bold text-dark">{badge.label}</p>
                  <p className="text-[10px] text-gray-400">{badge.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs: Specs / Beschrijving / Reviews */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-16">
          <div className="flex border-b">
            {(["specs", "beschrijving", "reviews"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 text-sm font-semibold transition-all ${
                  activeTab === tab
                    ? "text-primary border-b-2 border-primary bg-primary/5"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab === "specs" ? "Specificaties" : tab === "beschrijving" ? "Beschrijving" : `Reviews (${product.reviews})`}
              </button>
            ))}
          </div>

          <div className="p-6 md:p-8">
            {activeTab === "specs" && (
              <div className="grid sm:grid-cols-2 gap-3">
                {product.specs.map((spec, i) => (
                  <div
                    key={spec}
                    className={`flex items-center gap-3 py-3 px-4 rounded-xl ${
                      i % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                    <span className="text-gray-700">{spec}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "beschrijving" && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg mb-4">{product.description}</p>
                <h3 className="text-lg font-bold text-dark mt-6 mb-3">Kenmerken</h3>
                <ul className="space-y-2">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2 text-gray-600">
                      <Zap size={14} className="text-accent mt-1 flex-shrink-0" />
                      {spec}
                    </li>
                  ))}
                </ul>
                <h3 className="text-lg font-bold text-dark mt-6 mb-3">Waarom ARRA&apos;s?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Bij ARRA&apos;s Motorcycle & More krijgt u niet alleen een product van topkwaliteit,
                  maar ook de zekerheid van professionele service. Ons team van gecertificeerde technici
                  staat altijd voor u klaar voor installatie, onderhoud en reparatie.
                  Met onze 24/7 road assistance service bent u bovendien nooit alleen op de weg.
                </p>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6">
                {/* Rating summary */}
                <div className="flex items-center gap-6 bg-gray-50 rounded-2xl p-6">
                  <div className="text-center">
                    <p className="text-5xl font-black text-dark">{product.rating}</p>
                    <div className="flex items-center gap-0.5 mt-1 justify-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={i < product.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{product.reviews} reviews</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const pct = stars === product.rating ? 70 : stars === product.rating - 1 ? 20 : stars >= 3 ? 10 : 0;
                      return (
                        <div key={stars} className="flex items-center gap-2">
                          <span className="text-xs text-gray-500 w-3">{stars}</span>
                          <Star size={10} className="text-amber-400 fill-amber-400" />
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-[10px] text-gray-400 w-8">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sample reviews */}
                {[
                  { name: "R. Jhinkoe", date: "2 weken geleden", text: "Uitstekend product! Precies zoals beschreven. Snelle levering van ARRA's.", stars: 5 },
                  { name: "S. Pengel", date: "1 maand geleden", text: "Goede kwaliteit voor de prijs. De service bij ARRA's is altijd top.", stars: product.rating },
                  { name: "M. Doekhie", date: "2 maanden geleden", text: "Al mijn tweede aankoop hier. Betrouwbaar en professioneel advies gekregen.", stars: product.rating },
                ].map((review) => (
                  <div key={review.name} className="border-b border-gray-100 pb-5 last:border-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-primary font-bold text-sm">
                            {review.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-dark text-sm">{review.name}</p>
                          <p className="text-[10px] text-gray-400">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={i < review.stars ? "text-amber-400 fill-amber-400" : "text-gray-200"}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">{review.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-dark">
                Gerelateerde Producten
              </h2>
              <Link
                href={`/shop`}
                className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
              >
                Bekijk meer <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((p) => (
                <RelatedCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
