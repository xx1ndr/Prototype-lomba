import { Suspense } from "react";
import { ResultClient } from "./ResultClient";

export const metadata = {
  title: "Hasil Desain — Langitan AI Studio",
  description: "Lihat hasil pratinjau desain batik kustom Anda.",
};

export default function ResultPage() {
  return (
    <main className="bg-cream">
      <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-20 text-sm text-charcoal/60">Memuat hasil desain...</div>}>
        <ResultClient />
      </Suspense>
    </main>
  );
}
