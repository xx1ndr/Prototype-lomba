import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function AIStudioBanner() {
  return (
    <section className="bg-forest text-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[420px] overflow-hidden">
          <Image
            src="/images/batik-ref-3.jpg"
            alt="Detail motif Batik Ciprat Langitan"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-forest/20" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
            <div className="bg-cream/95 px-5 py-4 text-charcoal backdrop-blur-sm">
              <p className="text-[10px] tracking-[0.2em] text-olive uppercase">Referensi Nyata</p>
              <p className="mt-1 font-serif text-xl">Batik Ciprat Simbatan</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <div className="inline-flex w-fit items-center gap-2 text-[11px] tracking-[0.28em] text-cream/70 uppercase">
            <Sparkles size={14} strokeWidth={1.5} />
            AI Design Studio
          </div>
          <h2 className="mt-6 font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-[3.5rem]">
            Your Imagination,
            <br />
            <span className="italic text-beige">Our Heritage.</span>
          </h2>
          <p className="mt-7 max-w-lg text-[15px] leading-8 text-cream/78">
            Pilih produk, tentukan warna, dan kreasikan karakter motif ciprat sesuai selera Anda.
            AI Studio kami membantu memvisualisasikan ide Anda sebelum diwujudkan bersama pengrajin
            Batik Langitan.
          </p>
          <ul className="mt-8 space-y-3 text-[14px] text-cream/80">
            {[
              "Pilih jenis produk: gamis, baju koko, kemeja, atau kain.",
              "Atur warna dasar, motif ciprat, dan kombinasi warna.",
              "Lihat pratinjau langsung dan generate desain Anda.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 inline-block h-px w-4 shrink-0 bg-terracotta" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link
              href="/customize"
              className="inline-flex items-center gap-3 bg-cream px-7 py-3.5 text-[12px] font-medium tracking-[0.16em] text-forest uppercase transition-colors hover:bg-beige"
            >
              Start Designing
              <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
