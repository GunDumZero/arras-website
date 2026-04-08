"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  X,
  Star,
  ShoppingCart,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  Bike,
  Tag,
  Grid3x3,
  LayoutList,
  Phone,
  MessageCircle,
} from "lucide-react";
import {
  products,
  categoryLabels,
  categoryGroups,
  type ProductCategory,
  type Product,
} from "@/data/products";

type SortOption = "popular" | "price-asc" | "price-desc" | "rating" | "newest";
type ViewMode = "grid" | "list";

const sortLabels: Record<SortOption, string> = {
  popular: "Meest Populair",
  "price-asc": "Prijs: Laag → Hoog",
  "price-desc": "Prijs: Hoog → Laag",
  rating: "Beste Beoordeling",
  newest: "Nieuwste",
};

function formatPrice(price: number) {
  return `SRD ${price.toLocaleString("nl-NL")}`;
}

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

function ProductCard({ product, view }: { product: Product; view: ViewMode }) {
  const [showSpecs, setShowSpecs] = useState(false);

  if (view === "list") {
    return (
      <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col sm:flex-row">
        {/* Image */}
        <Link href={`/shop/${product.id}`} className="relative w-full sm:w-56 h-40 sm:h-auto flex-shrink-0 overflow-hidden block">
          <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient}`} />
          <BikeIcon className="absolute inset-0 w-full h-full p-6 opacity-20" />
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
        </Link>

        {/* Content */}
        <div className="flex-1 p-5 flex flex-col">
          <div className="flex-1">
            <p className="text-xs text-gray-500 font-medium mb-1">
              {categoryLabels[product.category]}
            </p>
            <Link href={`/shop/${product.id}`} className="block">
              <h3 className="font-bold text-dark text-lg mb-1 hover:text-primary transition-colors">{product.name}</h3>
            </Link>
            <p className="text-gray-600 text-sm mb-3">{product.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {product.specs.slice(0, 4).map((s) => (
                <span key={s} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <div>
                <p className="font-bold text-primary text-lg">{formatPrice(product.price)}</p>
                {product.originalPrice && (
                  <p className="text-xs text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < product.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}
                  />
                ))}
                <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="bg-primary/10 hover:bg-primary hover:text-white text-primary px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5">
                <ShoppingCart size={14} />
                <span className="hidden sm:inline">Toevoegen</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100">
      {/* Image */}
      <Link href={`/shop/${product.id}`} className="block relative h-44 md:h-52 overflow-hidden">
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
        <span className="absolute top-3 right-3 bg-black/30 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-1 rounded-lg">
          {categoryLabels[product.category]}
        </span>
        {/* Quick view on hover */}
        <button
          onClick={(e) => { e.preventDefault(); setShowSpecs(!showSpecs); }}
          className="absolute bottom-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-md"
        >
          <LayoutList size={14} className="text-dark" />
        </button>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link href={`/shop/${product.id}`}>
          <h3 className="font-bold text-dark text-sm md:text-base mb-1 line-clamp-1 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-500 text-xs mb-2 line-clamp-2">{product.description}</p>

        {/* Specs (expandable) */}
        {showSpecs && (
          <div className="flex flex-wrap gap-1 mb-2 animate-fade-in-up">
            {product.specs.map((s) => (
              <span key={s} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[10px]">
                {s}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-0.5 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={11}
              className={i < product.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"}
            />
          ))}
          <span className="text-[10px] text-gray-400 ml-1">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold text-primary text-sm md:text-base">{formatPrice(product.price)}</p>
            {product.originalPrice && (
              <p className="text-[10px] text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </p>
            )}
          </div>
          <button className="w-9 h-9 bg-primary/10 hover:bg-primary hover:text-white text-primary rounded-xl flex items-center justify-center transition-all">
            <ShoppingCart size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "all">("all");
  const [sort, setSort] = useState<SortOption>("popular");
  const [view, setView] = useState<ViewMode>("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const matchesSearch =
        search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.specs.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case "newest":
        result.sort((a, b) => (b.tag === "nieuw" ? 1 : 0) - (a.tag === "nieuw" ? 1 : 0));
        break;
      case "popular":
      default:
        result.sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [search, selectedCategory, sort, priceRange]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="min-h-screen bg-light-gray">
      {/* Header */}
      <div className="bg-gradient-to-r from-dark to-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 pt-8 pb-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              <ArrowLeft size={14} />
              Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-white">Shop</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-black mb-2">
                ARRA&apos;s <span className="text-primary">Shop</span>
              </h1>
              <p className="text-white/70">
                {filteredProducts.length} producten gevonden
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Zoek producten, onderdelen..."
                className="w-full pl-11 pr-10 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/40 focus:bg-white/15 focus:border-white/40 outline-none transition-all text-sm"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Categories */}
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-dark mb-4 flex items-center gap-2">
                  <Grid3x3 size={16} className="text-primary" />
                  Categorie&euml;n
                </h3>
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-all mb-1 ${
                    selectedCategory === "all"
                      ? "bg-primary text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  Alle producten
                  <span className="float-right text-xs opacity-60">{categoryCounts.all}</span>
                </button>

                {categoryGroups.map((group) => (
                  <div key={group.label} className="mt-3">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 mb-1">
                      {group.label}
                    </p>
                    {group.categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${
                          selectedCategory === cat
                            ? "bg-primary text-white font-medium"
                            : "text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        {categoryLabels[cat]}
                        <span className="float-right text-xs opacity-60">
                          {categoryCounts[cat] || 0}
                        </span>
                      </button>
                    ))}
                  </div>
                ))}
              </div>

              {/* Price range */}
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-dark mb-4 flex items-center gap-2">
                  <Tag size={16} className="text-primary" />
                  Prijsrange
                </h3>
                <div className="space-y-3">
                  <input
                    type="range"
                    min={0}
                    max={20000}
                    step={100}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full accent-primary"
                  />
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{formatPrice(priceRange[0])}</span>
                    <span>{formatPrice(priceRange[1])}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: "< SRD 100", range: [0, 100] as [number, number] },
                      { label: "< SRD 500", range: [0, 500] as [number, number] },
                      { label: "< SRD 5.000", range: [0, 5000] as [number, number] },
                      { label: "Alle", range: [0, 20000] as [number, number] },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => setPriceRange(preset.range)}
                        className="text-xs bg-gray-100 hover:bg-primary/10 hover:text-primary px-2 py-1.5 rounded-lg transition-all"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Help */}
              <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-5 text-white">
                <h3 className="font-bold mb-2">Hulp nodig?</h3>
                <p className="text-white/80 text-sm mb-4">
                  Onze experts helpen u het juiste product te kiezen.
                </p>
                <a
                  href="https://wa.me/5978000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white text-primary font-semibold px-4 py-2.5 rounded-xl text-sm hover:bg-gray-100 transition-all"
                >
                  <MessageCircle size={16} />
                  WhatsApp Ons
                </a>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
              {/* Mobile filter button */}
              <button
                onClick={() => setShowFilters(true)}
                className="lg:hidden flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl shadow-sm text-sm font-medium text-dark"
              >
                <SlidersHorizontal size={16} />
                Filters
                {selectedCategory !== "all" && (
                  <span className="bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    1
                  </span>
                )}
              </button>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {/* Sort */}
                <div className="relative flex-1 sm:flex-none">
                  <button
                    onClick={() => setShowSortDropdown(!showSortDropdown)}
                    className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl shadow-sm text-sm font-medium text-dark w-full sm:w-auto"
                  >
                    {sortLabels[sort]}
                    <ChevronDown size={14} className="text-gray-400" />
                  </button>
                  {showSortDropdown && (
                    <div className="absolute top-full mt-2 left-0 right-0 sm:right-auto sm:w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-20">
                      {(Object.keys(sortLabels) as SortOption[]).map((option) => (
                        <button
                          key={option}
                          onClick={() => {
                            setSort(option);
                            setShowSortDropdown(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                            sort === option
                              ? "bg-primary/10 text-primary font-medium"
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          {sortLabels[option]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* View toggle */}
                <div className="flex bg-white rounded-xl shadow-sm overflow-hidden">
                  <button
                    onClick={() => setView("grid")}
                    className={`p-2.5 transition-colors ${
                      view === "grid" ? "bg-primary text-white" : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    <Grid3x3 size={16} />
                  </button>
                  <button
                    onClick={() => setView("list")}
                    className={`p-2.5 transition-colors ${
                      view === "list" ? "bg-primary text-white" : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    <LayoutList size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Active filters */}
            {(selectedCategory !== "all" || search || priceRange[1] < 20000) && (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs text-gray-500">Actieve filters:</span>
                {selectedCategory !== "all" && (
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {categoryLabels[selectedCategory]}
                    <X size={12} />
                  </button>
                )}
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium"
                  >
                    &quot;{search}&quot;
                    <X size={12} />
                  </button>
                )}
                {priceRange[1] < 20000 && (
                  <button
                    onClick={() => setPriceRange([0, 20000])}
                    className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium"
                  >
                    Max {formatPrice(priceRange[1])}
                    <X size={12} />
                  </button>
                )}
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearch("");
                    setPriceRange([0, 20000]);
                  }}
                  className="text-xs text-gray-400 hover:text-primary underline"
                >
                  Alles wissen
                </button>
              </div>
            )}

            {/* Products */}
            {filteredProducts.length > 0 ? (
              <div
                className={
                  view === "grid"
                    ? "grid grid-cols-2 md:grid-cols-3 gap-4"
                    : "space-y-4"
                }
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} view={view} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                <Search size={48} className="text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-dark mb-2">Geen producten gevonden</h3>
                <p className="text-gray-500 mb-4">
                  Probeer andere zoektermen of pas de filters aan.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("all");
                    setPriceRange([0, 20000]);
                  }}
                  className="bg-primary text-white px-6 py-2.5 rounded-xl font-semibold text-sm"
                >
                  Filters wissen
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white overflow-y-auto">
            <div className="p-5">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-dark">Filters</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <p className="font-semibold text-dark mb-3">Categorie</p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setShowFilters(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm mb-1 ${
                    selectedCategory === "all"
                      ? "bg-primary text-white font-medium"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  Alle producten ({categoryCounts.all})
                </button>
                {categoryGroups.map((group) => (
                  <div key={group.label} className="mt-3">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 mb-1">
                      {group.label}
                    </p>
                    {group.categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setShowFilters(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm ${
                          selectedCategory === cat
                            ? "bg-primary text-white font-medium"
                            : "text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        {categoryLabels[cat]} ({categoryCounts[cat] || 0})
                      </button>
                    ))}
                  </div>
                ))}
              </div>

              {/* Price range */}
              <div className="mb-6">
                <p className="font-semibold text-dark mb-3">Prijsrange</p>
                <input
                  type="range"
                  min={0}
                  max={20000}
                  step={100}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                  className="w-full accent-primary mb-2"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>SRD 0</span>
                  <span>{formatPrice(priceRange[1])}</span>
                </div>
              </div>

              <button
                onClick={() => setShowFilters(false)}
                className="w-full bg-primary text-white py-3 rounded-xl font-semibold"
              >
                {filteredProducts.length} producten tonen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Back to home link */}
      <div className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Terug naar Home
          </Link>
          <div className="flex items-center gap-4">
            <a
              href="tel:+5978000000"
              className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors text-sm"
            >
              <Phone size={14} />
              +597 800 0000
            </a>
            <a
              href="https://wa.me/5978000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors text-sm"
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
