import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function OurStory() {
  return (
    <section className="bg-cream px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Images */}
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-beige">
            <Image
              src="/images/batik-ref-2.jpg"
              alt="Motif Batik Ciprat Langitan Simbatan dengan cipratan warna ekspresif"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden w-40 border-[6px] border-cream bg-beige shadow-[0_10px_30px_rgba(41,43,37,0.12)] sm:block md:w-52 lg:-right-8 lg:-bottom-8">
            <div className="relative aspect-square">
              <Image
                src="/images/batik-ref-1.jpg"
                alt="Detail kain Batik Ciprat Langitan"
                fill
                className="object-cover"
                sizes="208px"
              />
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="lg:col-span-6 lg:pl-6">
          <p className="text-[11px] font-medium tracking-[0.3em] text-olive uppercase">Cerita Kami</p>
          <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-charcoal sm:text-5xl">
            Dari Simbatan,
            <br />
            untuk Anda.
          </h2>
          <div className="mt-8 space-y-5 text-[15px] leading-8 text-charcoal/75">
            <p>
              <span className="text-charcoal">Batik Ciprat Langitan</span> lahir dari tangan-tangan
              pengrajin di Simbatan, Magetan, Jawa Timur. Setiap cipratan warna adalah ekspresi
              bebas yang tidak pernah sama — menjadikan setiap helai kain benar-benar unik.
            </p>
            <p>
              Di balik keindahannya, ada semangat pemberdayaan masyarakat lokal. Langitan AI Studio
              hadir untuk memperluas jangkauan karya mereka: menghubungkan warisan batik ciprat
              dengan generasi baru melalui pengalaman digital yang personal.
            </p>
            <p>
              Di sini, Anda bukan hanya membeli batik. Anda ikut menciptakannya.
            </p>
          </div>
          <Link
            href="/about"
            className="group mt-10 inline-flex items-center gap-3 text-[12px] font-medium tracking-[0.14em] text-charcoal uppercase"
          >
            <span className="link-underline">Kenali Langitan Lebih Dekat</span>
            <ArrowRight size={15} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
