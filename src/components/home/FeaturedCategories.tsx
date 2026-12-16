import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const categoryCards = [
  {
    name: "Gamis",
    href: "/collection?category=Gamis",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=900&auto=format&fit=crop",
    note: "Anggun & leluasa",
  },
  {
    name: "Baju Koko",
    href: "/collection?category=Baju+Koko",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=900&auto=format&fit=crop",
    note: "Rapi & berkarakter",
  },
  {
    name: "Kemeja",
    href: "/collection?category=Kemeja",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=900&auto=format&fit=crop",
    note: "Versatile sehari-hari",
  },
  {
    name: "Kain Batik",
    href: "/collection?category=Kain+Batik",
    image: "/images/batik-ref-2.jpg",
    note: "Kanvas kreativitas Anda",
  },
];

export function FeaturedCategories() {
  return (
    <section className="bg-cream px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.3em] text-olive uppercase">Kategori</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
              Temukan yang Anda cari.
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-7 text-charcoal/70">
            Dari busana siap pakai hingga kain batik yang bisa Anda wujudkan sesuai imajinasi.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {categoryCards.map((card) => (
            <Link key={card.name} href={card.href} className="group relative block overflow-hidden bg-beige">
              <div className="relative aspect-[3/4]">
                <Image
                  src={card.image}
                  alt={`Kategori ${card.name}`}
                  fill
                  className="img-zoom object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-charcoal/10 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-cream/75 uppercase">{card.note}</p>
                  <h3 className="mt-1.5 font-serif text-2xl text-cream sm:text-3xl">{card.name}</h3>
                </div>
                <span className="mb-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/40 text-cream transition-all duration-300 group-hover:bg-cream group-hover:text-charcoal">
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
