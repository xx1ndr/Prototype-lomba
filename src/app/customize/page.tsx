import { Suspense } from "react";
import { CustomizerClient } from "./CustomizerClient";

export const metadata = {
  title: "AI Design Studio — Langitan AI Studio",
  description: "Rancang desain Batik Ciprat Langitan Anda sendiri dengan bantuan AI Studio.",
};

export default function CustomizePage() {
  return (
    <main className="bg-cream">
      <div className="border-b border-charcoal/10 bg-[#FBF8F3] px-5 py-12 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-medium tracking-[0.3em] text-olive uppercase">AI Design Studio</p>
          <h1 className="mt-4 font-serif text-4xl text-charcoal sm:text-5xl">
            Rancang Batik Anda.
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-8 text-charcoal/72">
            Pilih produk, atur warna, dan tentukan karakter ciprat Anda. Pratinjau akan berubah
            secara langsung mengikuti setiap pilihan Anda.
          </p>
        </div>
      </div>
      <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-16 text-sm text-charcoal/60">Memuat studio...</div>}>
        <CustomizerClient />
      </Suspense>
    </main>
  );
}
