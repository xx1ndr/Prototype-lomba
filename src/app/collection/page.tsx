import { Suspense } from "react";
import { CollectionClient } from "./CollectionClient";

export const metadata = {
  title: "Collection — Langitan AI Studio",
  description: "Jelajahi koleksi Batik Ciprat Langitan: gamis, baju koko, kemeja, dan kain batik.",
};

export default function CollectionPage() {
  return (
    <main className="bg-cream">
      <div className="border-b border-charcoal/10 bg-[#FBF8F3] px-5 py-14 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-medium tracking-[0.3em] text-olive uppercase">Langitan Collection</p>
          <h1 className="mt-4 font-serif text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            Koleksi Batik Ciprat.
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-8 text-charcoal/72">
            Setiap helai membawa karakter ciprat yang unik dari Simbatan, Magetan. Temukan busana
            yang berbicara tentang Anda — atau ciptakan sendiri di AI Studio.
          </p>
        </div>
      </div>
      <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-16 text-sm text-charcoal/60">Memuat koleksi...</div>}>
        <CollectionClient />
      </Suspense>
    </main>
  );
}
