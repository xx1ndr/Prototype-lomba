"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { products, categories, type Category } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

const allColors = Array.from(
  new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values()
);

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

export function CollectionClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category") as Category | null;

  const [activeCategory, setActiveCategory] = useState<Category | "Semua">(
    initialCategory && categories.includes(initialCategory) ? initialCategory : "Semua"
  );
  const [activeColor, setActiveColor] = useState<string>("Semua");
  const [sort, setSort] = useState<SortKey>("featured");
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const cat = searchParams.get("category") as Category | null;
    if (cat && categories.includes(cat)) setActiveCategory(cat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCategory !== "Semua") list = list.filter((p) => p.category === activeCategory);
    if (activeColor !== "Semua") list = list.filter((p) => p.colors.some((c) => c.name === activeColor));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name, "id"));
        break;
      default:
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return list;
  }, [activeCategory, activeColor, sort, query]);

  const hasFilters = activeCategory !== "Semua" || activeColor !== "Semua" || query.trim().length > 0;

  function clearAll() {
    setActiveCategory("Semua");
    setActiveColor("Semua");
    setQuery("");
    router.push("/collection");
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-charcoal/10 pb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters((v) => !v)}
            className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-2.5 text-[12px] tracking-[0.08em] text-charcoal transition-colors hover:border-charcoal"
          >
            <SlidersHorizontal size={15} strokeWidth={1.5} />
            Filter
          </button>
          <p className="text-[13px] text-charcoal/55">{filtered.length} produk</p>
          {hasFilters && (
            <button onClick={clearAll} className="inline-flex items-center gap-1 text-[12px] text-terracotta hover:underline">
              <X size={13} /> Hapus filter
            </button>
          )}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari produk..."
              className="w-full border border-charcoal/15 bg-white py-2.5 pl-9 pr-4 text-[13px] text-charcoal outline-none transition-colors placeholder:text-charcoal/35 focus:border-forest sm:w-64"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="border border-charcoal/15 bg-white px-3 py-2.5 text-[13px] text-charcoal outline-none focus:border-forest"
          >
            <option value="featured">Pilihan Utama</option>
            <option value="price-asc">Harga: Rendah ke Tinggi</option>
            <option value="price-desc">Harga: Tinggi ke Rendah</option>
            <option value="name">Nama: A–Z</option>
          </select>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="grid gap-8 border-b border-charcoal/10 py-6 md:grid-cols-2">
          <div>
            <p className="mb-3 text-[11px] font-medium tracking-[0.18em] text-charcoal/60 uppercase">Kategori</p>
            <div className="flex flex-wrap gap-2">
              {["Semua", ...categories].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as Category | "Semua")}
                  className={`px-4 py-2 text-[12px] tracking-[0.04em] transition-colors ${
                    activeCategory === cat
                      ? "bg-forest text-cream"
                      : "border border-charcoal/15 text-charcoal/75 hover:border-charcoal/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-[11px] font-medium tracking-[0.18em] text-charcoal/60 uppercase">Warna</p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setActiveColor("Semua")}
                className={`px-3 py-1.5 text-[12px] ${activeColor === "Semua" ? "text-forest underline underline-offset-4" : "text-charcoal/60"}`}
              >
                Semua
              </button>
              {allColors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setActiveColor(color.name)}
                  title={color.name}
                  className={`h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 ${
                    activeColor === color.name ? "border-forest scale-110" : "border-transparent ring-1 ring-charcoal/15"
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  <span className="sr-only">{color.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <p className="font-serif text-2xl text-charcoal">Produk tidak ditemukan.</p>
          <p className="mt-3 text-[14px] text-charcoal/60">Coba ubah filter atau kata kunci pencarian Anda.</p>
          <button onClick={clearAll} className="mt-6 text-[13px] text-forest underline underline-offset-4">
            Hapus semua filter
          </button>
        </div>
      )}
    </div>
  );
}
