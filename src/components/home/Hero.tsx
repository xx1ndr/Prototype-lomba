import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-7xl min-h-[78vh] grid-cols-1 lg:grid-cols-12">
        {/* Text */}
        <div className="relative z-10 flex flex-col justify-center px-5 py-16 sm:px-8 lg:col-span-5 lg:py-24 lg:pr-10">
          <p className="animate-fade-up text-[11px] font-medium tracking-[0.32em] text-olive uppercase">
            Batik Ciprat Langitan • Simbatan, Magetan
          </p>
          <h1 className="animate-fade-up delay-100 mt-6 font-serif text-[3.2rem] leading-[0.95] tracking-[-0.02em] text-charcoal sm:text-[4.2rem] lg:text-[5rem]">
            Tradition,
            <br />
            <span className="text-forest italic">Reimagined.</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-7 max-w-md text-[15px] leading-8 text-charcoal/75">
            Discover the beauty of Indonesian batik. Create your own style with Langitan —
            where heritage meets your personal imagination.
          </p>
          <div className="animate-fade-up delay-300 mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/collection"
              className="inline-flex items-center gap-3 bg-forest px-7 py-3.5 text-[12px] font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-[#2a3d2f]"
            >
              Explore Collection
              <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
            <Link
              href="/customize"
              className="inline-flex items-center gap-3 border border-charcoal/35 px-7 py-3.5 text-[12px] font-medium tracking-[0.16em] text-charcoal uppercase transition-colors hover:border-charcoal hover:bg-charcoal hover:text-cream"
            >
              Create Your Batik
            </Link>
          </div>
          <div className="animate-fade-up delay-400 mt-14 flex items-center gap-8 text-[11px] tracking-[0.14em] text-charcoal/55 uppercase">
            <span className="flex items-center gap-2">
              <span className="inline-block h-px w-6 bg-charcoal/30" />
              Handmade
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-px w-6 bg-charcoal/30" />
              Local UMKM
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-px w-6 bg-charcoal/30" />
              AI-Powered
            </span>
          </div>
        </div>

        {/* Image */}
        <div className="relative min-h-[420px] lg:col-span-7 lg:min-h-0">
          <div className="absolute inset-0 lg:left-6">
            <Image
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1600&auto=format&fit=crop"
              alt="Model mengenakan busana fashion bernuansa earthy yang elegan"
              fill
              priority
              className="object-cover object-[center_20%]"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/20 to-transparent lg:via-cream/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-cream/40 via-transparent to-transparent lg:hidden" />
          </div>
          {/* Inset batik reference */}
          <div className="absolute bottom-6 right-5 z-10 hidden w-44 shadow-[0_12px_40px_rgba(41,43,37,0.18)] sm:block lg:bottom-10 lg:right-10 lg:w-52">
            <div className="relative aspect-[3/4] border-[6px] border-cream">
              <Image
                src="/images/batik-ref-1.jpg"
                alt="Detail Batik Ciprat Langitan Simbatan"
                fill
                className="object-cover"
                sizes="208px"
              />
            </div>
            <p className="bg-cream px-3 py-2 text-[9px] tracking-[0.18em] text-charcoal/60 uppercase">
              Ciprat Langitan Asli
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
