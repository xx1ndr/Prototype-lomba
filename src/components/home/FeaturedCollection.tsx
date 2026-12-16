import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export function FeaturedCollection() {
  const featured = getFeaturedProducts().slice(0, 4);

  return (
    <section className="bg-[#FBF8F3] px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.3em] text-olive uppercase">Koleksi Pilihan</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
              The Langitan Collection.
            </h2>
          </div>
          <Link
            href="/collection"
            className="group inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.14em] text-charcoal uppercase"
          >
            <span className="link-underline">Lihat Semua</span>
            <ArrowRight size={15} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
