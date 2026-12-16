import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-beige">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="img-zoom object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {product.tag && (
          <span className="absolute left-3 top-3 bg-cream/92 px-2.5 py-1 text-[10px] tracking-[0.14em] text-charcoal uppercase">
            {product.tag}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-charcoal/90 px-4 py-3 text-center text-[11px] tracking-[0.16em] text-cream uppercase transition-transform duration-300 group-hover:translate-y-0">
          View Details
        </div>
      </div>
      <div className="pt-4">
        <p className="text-[11px] tracking-[0.14em] text-olive uppercase">{product.category}</p>
        <h3 className="mt-1.5 font-serif text-[1.35rem] leading-tight text-charcoal">
          {product.name}
        </h3>
        <p className="mt-2 text-[14px] text-charcoal/75">{formatPrice(product.price)}</p>
        <div className="mt-3 flex items-center gap-1.5">
          {product.colors.map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="inline-block h-3.5 w-3.5 rounded-full border border-charcoal/15"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>
    </Link>
  );
}
