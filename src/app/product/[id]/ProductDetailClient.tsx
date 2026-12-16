"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, ChevronRight, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { addToCart } from "@/lib/store";

export function ProductDetailClient({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? "");
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart({
      id: `product-${product.id}-${selectedSize}-${selectedColor}`,
      name: product.name,
      price: product.price,
      quantity: qty,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      kind: "product",
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <main className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-6 lg:px-8">
        <nav className="flex items-center gap-2 text-[12px] text-charcoal/55">
          <Link href="/" className="hover:text-charcoal">Home</Link>
          <ChevronRight size={13} />
          <Link href="/collection" className="hover:text-charcoal">Collection</Link>
          <ChevronRight size={13} />
          <span className="text-charcoal/80">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[3/4] overflow-hidden bg-beige">
            <Image
              src={product.images[activeImage] || product.image}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative aspect-[3/4] overflow-hidden bg-beige ${
                    activeImage === idx ? "ring-1 ring-charcoal ring-offset-2 ring-offset-cream" : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`${product.name} ${idx + 1}`} fill className="object-cover" sizes="120px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="lg:py-4">
          <p className="text-[11px] font-medium tracking-[0.28em] text-olive uppercase">{product.category}</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-[18px] text-charcoal">{formatPrice(product.price)}</p>
          <p className="mt-2 text-[12px] tracking-[0.06em] text-olive">
            {product.availability === "Ready Stock" ? "● Tersedia" : "○ Pre-Order"}
          </p>

          <div className="mt-8 border-t border-charcoal/10 pt-8">
            <p className="text-[15px] leading-8 text-charcoal/75">{product.description}</p>
          </div>

          {/* Color */}
          <div className="mt-8">
            <p className="label-field">Warna <span className="normal-case tracking-normal text-charcoal/50">— {selectedColor}</span></p>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  title={color.name}
                  className={`relative h-9 w-9 rounded-full border-2 transition-transform hover:scale-105 ${
                    selectedColor === color.name ? "border-forest" : "border-transparent ring-1 ring-charcoal/15"
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  {selectedColor === color.name && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <Check size={14} className={color.hex.toLowerCase() === "#f5f1e8" || color.hex.toLowerCase() === "#e8dfd0" || color.hex.toLowerCase() === "#d8c9ae" ? "text-charcoal" : "text-white"} />
                    </span>
                  )}
                  <span className="sr-only">{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-8">
            <p className="label-field">Ukuran</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[3rem] border px-4 py-2.5 text-[12px] tracking-[0.04em] transition-colors ${
                    selectedSize === size
                      ? "border-charcoal bg-charcoal text-cream"
                      : "border-charcoal/20 text-charcoal/75 hover:border-charcoal/50"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="mt-3 text-[12px] text-charcoal/50">Ukuran pakaian dapat dikonfirmasi saat pemesanan.</p>
          </div>

          {/* Quantity */}
          <div className="mt-8">
            <p className="label-field">Jumlah</p>
            <div className="mt-3 inline-flex items-center border border-charcoal/20">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="inline-flex h-11 w-11 items-center justify-center text-charcoal/70 hover:bg-charcoal/5"
                aria-label="Kurangi jumlah"
              >
                <Minus size={15} />
              </button>
              <span className="w-12 text-center text-[14px] text-charcoal">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="inline-flex h-11 w-11 items-center justify-center text-charcoal/70 hover:bg-charcoal/5"
                aria-label="Tambah jumlah"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleAdd}
              className="inline-flex flex-1 items-center justify-center gap-3 bg-forest px-7 py-4 text-[12px] font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-[#2a3d2f]"
            >
              {added ? <Check size={16} /> : <ShoppingBag size={16} strokeWidth={1.5} />}
              {added ? "Ditambahkan" : "Add to Cart"}
            </button>
            <Link
              href={`/customize?product=${encodeURIComponent(product.category === "Kain Batik" ? "kain-batik" : product.category.toLowerCase().replace(/ /g, "-"))}&from=${product.id}`}
              className="inline-flex flex-1 items-center justify-center gap-3 border border-charcoal/30 px-7 py-4 text-[12px] font-medium tracking-[0.16em] text-charcoal uppercase transition-colors hover:border-charcoal hover:bg-charcoal hover:text-cream"
            >
              <Sparkles size={16} strokeWidth={1.5} />
              Customize This Product
            </Link>
          </div>

          {/* Details */}
          <div className="mt-10 space-y-5 border-t border-charcoal/10 pt-8 text-[13px] leading-7 text-charcoal/70">
            <div>
              <p className="font-medium text-charcoal">Material</p>
              <p className="mt-1">{product.material}</p>
            </div>
            <div>
              <p className="font-medium text-charcoal">Catatan</p>
              <p className="mt-1">
                Motif batik ciprat dibuat secara manual sehingga setiap produk memiliki karakter
                cipratan yang unik dan tidak identik satu sama lain.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
