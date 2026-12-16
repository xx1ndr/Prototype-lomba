"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Download, Loader2, Pencil, RefreshCw, ShoppingBag, Sparkles } from "lucide-react";
import { BatikPreview } from "@/components/customize/BatikPreview";
import { motifOptions, productOptions } from "@/data/customization";
import { formatPrice } from "@/lib/format";
import { addToCart, loadResult, saveResult, type GeneratedResult } from "@/lib/store";

const basePriceByProduct: Record<string, number> = {
  gamis: 525000,
  "baju-koko": 415000,
  kemeja: 365000,
  "kain-batik": 295000,
};

export function ResultClient() {
  const router = useRouter();
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [saved, setSaved] = useState(false);
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    setResult(loadResult());
    setLoading(false);
  }, []);

  async function handleRegenerate() {
    if (!result) return;
    setRegenerating(true);
    await new Promise((r) => setTimeout(r, 1800));
    const next: GeneratedResult = {
      ...result,
      id: `LNG-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
    saveResult(next);
    setResult(next);
    setRegenerating(false);
  }

  function handleSave() {
    if (!result) return;
    // Save a JSON snapshot download (honest, useful)
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `langitan-design-${result.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleOrder() {
    if (!result) return;
    const productName = productOptions.find((p) => p.id === result.config.productId)?.name || "Produk";
    const motifName = motifOptions.find((m) => m.id === result.config.motifId)?.name || "Motif";
    const price = basePriceByProduct[result.config.productId] || 350000;
    addToCart({
      id: `custom-${result.id}`,
      name: `Custom ${productName} — ${motifName}`,
      price,
      quantity: 1,
      image: "/images/batik-ref-1.jpg",
      kind: "custom",
      config: result.config,
      note: `Design ID: ${result.id}`,
    });
    setOrdered(true);
    setTimeout(() => router.push("/order"), 700);
  }

  if (loading) {
    return <div className="mx-auto max-w-7xl px-5 py-20 text-sm text-charcoal/60">Memuat hasil desain...</div>;
  }

  if (!result) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <p className="text-[11px] tracking-[0.28em] text-olive uppercase">AI Design Studio</p>
        <h1 className="mt-5 font-serif text-4xl text-charcoal">Belum ada desain.</h1>
        <p className="mt-4 text-[15px] leading-7 text-charcoal/70">
          Mulai dari customizer untuk membuat desain batik Anda sendiri.
        </p>
        <Link href="/customize" className="mt-8 inline-flex items-center gap-3 bg-forest px-7 py-3.5 text-[12px] font-medium tracking-[0.16em] text-cream uppercase">
          <Sparkles size={15} /> Mulai Desain
        </Link>
      </div>
    );
  }

  const productName = productOptions.find((p) => p.id === result.config.productId)?.name || "Produk";
  const motifName = motifOptions.find((m) => m.id === result.config.motifId)?.name || "Motif";
  const price = basePriceByProduct[result.config.productId] || 350000;
  const colorModeLabel = result.config.colorMode === "single" ? "Single Color" : result.config.colorMode === "multi" ? "Multiple Colors" : "Gradient";

  return (
    <div>
      <div className="border-b border-charcoal/10 bg-[#FBF8F3] px-5 py-10 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link href="/customize" className="inline-flex items-center gap-2 text-[12px] tracking-[0.08em] text-charcoal/60 hover:text-charcoal">
            <ArrowLeft size={14} /> Kembali ke Customizer
          </Link>
          <p className="mt-6 text-[11px] font-medium tracking-[0.3em] text-olive uppercase">Hasil Desain Anda</p>
          <h1 className="mt-4 font-serif text-4xl text-charcoal sm:text-5xl">{result.previewTitle}</h1>
          <p className="mt-3 text-[13px] text-charcoal/55">Design ID: {result.id} &nbsp;•&nbsp; {new Date(result.createdAt).toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" })}</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-10 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-14">
        {/* Preview */}
        <div className="lg:col-span-7">
          <div className="border border-charcoal/10 bg-white p-4 sm:p-6">
            <div className="relative aspect-[4/5] overflow-hidden border border-charcoal/8 bg-[#FBF8F3]">
              {regenerating ? (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-cream/80 backdrop-blur-[2px]">
                  <Loader2 size={28} className="animate-spin text-forest" />
                  <p className="mt-4 font-serif text-2xl text-charcoal">Generating your batik...</p>
                  <p className="mt-2 text-[13px] text-charcoal/60">Menyusun komposisi ciprat berdasarkan konfigurasi Anda.</p>
                </div>
              ) : null}
              <BatikPreview config={result.config} className="h-full w-full" />
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3 border border-terracotta/20 bg-terracotta/[0.06] px-4 py-3">
            <span className="mt-0.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
            <p className="text-[12px] leading-6 text-charcoal/70">
              <span className="font-medium text-charcoal">Label simulasi:</span> {result.previewNote}
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5">
          <div className="border-b border-charcoal/10 pb-8">
            <p className="text-[11px] tracking-[0.22em] text-olive uppercase">Ringkasan Produk</p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal">{productName} Langitan</h2>
            <p className="mt-2 text-[18px] text-charcoal">{formatPrice(price)}</p>
            <p className="mt-2 text-[12px] text-charcoal/55">Estimasi harga dasar. Harga akhir dapat berbeda sesuai ukuran dan detail pemesanan.</p>
          </div>

          <div className="space-y-5 py-8">
            <p className="text-[11px] tracking-[0.22em] text-olive uppercase">Konfigurasi Desain</p>
            <SummaryRow label="Produk" value={productName} />
            <SummaryRow label="Motif" value={motifName} />
            <SummaryRow label="Warna Dasar">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-4 w-4 rounded-full border border-charcoal/10" style={{ backgroundColor: result.config.baseColor }} />
                <span className="font-mono text-[12px] uppercase">{result.config.baseColor}</span>
              </span>
            </SummaryRow>
            <SummaryRow label="Mode Warna" value={colorModeLabel} />
            <SummaryRow label="Warna Motif">
              <span className="inline-flex flex-wrap gap-1.5">
                {result.config.colorMode === "gradient" ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-4 w-8 border border-charcoal/10" style={{ background: `linear-gradient(90deg, ${result.config.gradientFrom}, ${result.config.gradientTo})` }} />
                    <span className="font-mono text-[11px] uppercase text-charcoal/70">{result.config.gradientFrom} → {result.config.gradientTo}</span>
                  </span>
                ) : (
                  result.config.motifColors.map((c, i) => (
                    <span key={c + i} className="inline-block h-5 w-5 rounded-full border border-charcoal/10" style={{ backgroundColor: c }} title={c} />
                  ))
                )}
              </span>
            </SummaryRow>
            <SummaryRow label="Kepadatan" value={`${result.config.density}%`} />
            <SummaryRow label="Skala" value={`${result.config.scale}%`} />
            <SummaryRow label="Penempatan" value={result.config.placement === "allover" ? "All Over" : result.config.placement === "center" ? "Center Focus" : "Border"} />
            <SummaryRow label="Intensitas" value={`${result.config.intensity}%`} />
          </div>

          <div className="space-y-3 border-t border-charcoal/10 pt-8">
            <button
              onClick={handleOrder}
              className="inline-flex w-full items-center justify-center gap-3 bg-forest px-7 py-4 text-[12px] font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-[#2a3d2f]"
            >
              {ordered ? <Check size={16} /> : <ShoppingBag size={16} strokeWidth={1.5} />}
              {ordered ? "Ditambahkan ke Pesanan" : "Request Order"}
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => router.push("/customize")}
                className="inline-flex items-center justify-center gap-2 border border-charcoal/25 px-4 py-3.5 text-[11px] tracking-[0.12em] text-charcoal uppercase hover:border-charcoal/50"
              >
                <Pencil size={14} /> Edit Design
              </button>
              <button
                onClick={handleRegenerate}
                disabled={regenerating}
                className="inline-flex items-center justify-center gap-2 border border-charcoal/25 px-4 py-3.5 text-[11px] tracking-[0.12em] text-charcoal uppercase hover:border-charcoal/50 disabled:opacity-60"
              >
                <RefreshCw size={14} className={regenerating ? "animate-spin" : ""} /> Regenerate
              </button>
            </div>
            <button
              onClick={handleSave}
              className="inline-flex w-full items-center justify-center gap-2 border border-charcoal/15 px-4 py-3.5 text-[11px] tracking-[0.12em] text-charcoal/70 uppercase hover:border-charcoal/35"
            >
              {saved ? <Check size={14} /> : <Download size={14} />}
              {saved ? "Desain Tersimpan (JSON)" : "Save Design"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, children }: { label: string; value?: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-charcoal/6 pb-4 text-[13px]">
      <span className="text-charcoal/55">{label}</span>
      <span className="text-right text-charcoal">{children ?? value}</span>
    </div>
  );
}
