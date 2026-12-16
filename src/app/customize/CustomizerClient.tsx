"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Loader2, Palette, RotateCcw, Sparkles } from "lucide-react";
import { BatikPreview } from "@/components/customize/BatikPreview";
import {
  baseColorPresets,
  defaultCustomization,
  motifColorPresets,
  motifOptions,
  productOptions,
  type CustomizationConfig,
  type PatternColorMode,
} from "@/data/customization";
import { loadConfig, saveConfig, saveResult } from "@/lib/store";

const placementOptions: { id: CustomizationConfig["placement"]; label: string; note: string }[] = [
  { id: "allover", label: "All Over", note: "Cipratan merata di seluruh bidang" },
  { id: "center", label: "Center Focus", note: "Fokus di bagian tengah" },
  { id: "border", label: "Border", note: "Cipratan menepi ke sisi-sisi" },
];

function StepHeading({ step, title, subtitle }: { step: number; title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <p className="text-[10px] font-medium tracking-[0.22em] text-olive uppercase">Step {step}</p>
      <h3 className="mt-1 font-serif text-2xl text-charcoal">{title}</h3>
      {subtitle && <p className="mt-1 text-[13px] leading-6 text-charcoal/60">{subtitle}</p>}
    </div>
  );
}

export function CustomizerClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [config, setConfig] = useState<CustomizationConfig>(defaultCustomization);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = loadConfig();
    const productParam = searchParams.get("product");
    const validIds = new Set(productOptions.map((p) => p.id));
    const next = { ...saved };
    if (productParam && validIds.has(productParam)) next.productId = productParam;
    setConfig(next);
    setLoaded(true);
  }, [searchParams]);

  useEffect(() => {
    if (loaded) saveConfig(config);
  }, [config, loaded]);

  function update<K extends keyof CustomizationConfig>(key: K, value: CustomizationConfig[K]) {
    setConfig((prev) => ({ ...prev, [key]: value }));
  }

  function toggleMotifColor(hex: string) {
    setConfig((prev) => {
      const exists = prev.motifColors.includes(hex);
      if (prev.colorMode === "single") return { ...prev, motifColors: [hex] };
      if (exists) {
        const next = prev.motifColors.filter((c) => c !== hex);
        return { ...prev, motifColors: next.length ? next : [hex] };
      }
      return { ...prev, motifColors: [...prev.motifColors, hex].slice(0, 5) };
    });
  }

  function setColorMode(mode: PatternColorMode) {
    setConfig((prev) => {
      if (mode === "single") return { ...prev, colorMode: mode, motifColors: [prev.motifColors[0] || "#E8D36A"] };
      if (mode === "gradient") return { ...prev, colorMode: mode };
      return { ...prev, colorMode: mode, motifColors: prev.motifColors.length ? prev.motifColors : ["#E8D36A", "#C96B5C"] };
    });
  }

  function reset() {
    setConfig(defaultCustomization);
  }

  async function handleGenerate() {
    setIsGenerating(true);
    saveConfig(config);
    // Simulate AI generation / processing time
    await new Promise((r) => setTimeout(r, 2200));
    const productName = productOptions.find((p) => p.id === config.productId)?.name || "Produk";
    const motifName = motifOptions.find((m) => m.id === config.motifId)?.name || "Motif";
    const result = {
      id: `LNG-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      config,
      previewTitle: `${productName} ${motifName}`,
      previewNote:
        "Ini adalah pratinjau simulasi berdasarkan konfigurasi Anda. Integrasi AI image generation akan menghasilkan visual yang lebih fotorealistik pada tahap pengembangan berikutnya.",
    };
    saveResult(result);
    setIsGenerating(false);
    router.push("/customize/result");
  }

  const selectedMotif = useMemo(() => motifOptions.find((m) => m.id === config.motifId), [config.motifId]);
  const selectedProduct = useMemo(() => productOptions.find((p) => p.id === config.productId), [config.productId]);

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-10 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-14">
      {/* LEFT: Config */}
      <div className="space-y-10 lg:col-span-6">
        {/* Step 1 */}
        <section className="border-b border-charcoal/10 pb-10">
          <StepHeading step={1} title="Pilih Produk" subtitle="Tentukan jenis produk yang ingin Anda kreasikan." />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {productOptions.map((p) => {
              const active = config.productId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => update("productId", p.id)}
                  className={`relative border px-3 py-4 text-left transition-all ${
                    active ? "border-forest bg-forest text-cream" : "border-charcoal/15 bg-white text-charcoal hover:border-charcoal/40"
                  }`}
                >
                  <span className="block text-[13px] font-medium leading-snug">{p.name}</span>
                  <span className={`mt-1.5 block text-[10px] leading-4 ${active ? "text-cream/70" : "text-charcoal/50"}`}>
                    {p.note}
                  </span>
                  {active && <Check size={14} className="absolute right-2 top-2" />}
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2 */}
        <section className="border-b border-charcoal/10 pb-10">
          <StepHeading step={2} title="Warna Dasar" subtitle="Pilih warna dasar kain untuk produk Anda." />
          <div className="flex flex-wrap items-center gap-3">
            {baseColorPresets.map((c) => {
              const active = config.baseColor.toLowerCase() === c.hex.toLowerCase();
              return (
                <button
                  key={c.hex}
                  onClick={() => update("baseColor", c.hex)}
                  title={c.name}
                  className={`relative h-10 w-10 rounded-full border-2 transition-transform hover:scale-105 ${
                    active ? "border-forest scale-110" : "border-white ring-1 ring-charcoal/15"
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  {active && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <Check size={14} className={isLight(c.hex) ? "text-charcoal" : "text-white"} />
                    </span>
                  )}
                  <span className="sr-only">{c.name}</span>
                </button>
              );
            })}
            <div className="ml-2 flex items-center gap-3">
              <label className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-dashed border-charcoal/35 bg-white text-charcoal/60 hover:border-charcoal/60">
                <Palette size={16} />
                <input
                  type="color"
                  value={config.baseColor}
                  onChange={(e) => update("baseColor", e.target.value)}
                  className="absolute inset-0 cursor-pointer opacity-0"
                  aria-label="Pilih warna custom"
                />
              </label>
              <span className="text-[12px] text-charcoal/55">
                Custom: <span className="font-mono uppercase text-charcoal/75">{config.baseColor}</span>
              </span>
            </div>
          </div>
        </section>

        {/* Step 3 */}
        <section className="border-b border-charcoal/10 pb-10">
          <StepHeading step={3} title="Pilih Motif" subtitle="Karakter ciprat menentukan nuansa desain Anda. Nama motif adalah opsi awal dan dapat dikonfirmasi kepada UMKM." />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {motifOptions.map((m) => {
              const active = config.motifId === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => update("motifId", m.id)}
                  className={`flex items-start gap-4 border p-4 text-left transition-all ${
                    active ? "border-forest bg-forest/[0.04]" : "border-charcoal/12 bg-white hover:border-charcoal/35"
                  }`}
                >
                  <div className="relative mt-0.5 h-12 w-12 shrink-0 overflow-hidden rounded-full border border-charcoal/10" style={{ backgroundColor: config.baseColor }}>
                    {m.swatch.map((c, i) => (
                      <span
                        key={c + i}
                        className="absolute rounded-full"
                        style={{
                          backgroundColor: c,
                          width: i === 0 ? "55%" : "40%",
                          height: i === 0 ? "55%" : "40%",
                          left: i === 0 ? "10%" : i === 1 ? "45%" : "20%",
                          top: i === 0 ? "15%" : i === 1 ? "15%" : "50%",
                          opacity: 0.9,
                        }}
                      />
                    ))}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[14px] font-medium text-charcoal">{m.name}</p>
                      {active && <Check size={14} className="text-forest" />}
                    </div>
                    <p className="mt-1 text-[12px] leading-5 text-charcoal/60">{m.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 4 */}
        <section className="border-b border-charcoal/10 pb-10">
          <StepHeading step={4} title="Warna Motif" subtitle="Tentukan komposisi warna cipratan pada desain Anda." />
          <div className="mb-5 flex flex-wrap gap-2">
            {([
              { id: "single", label: "Single Color" },
              { id: "multi", label: "Multiple Colors" },
              { id: "gradient", label: "Gradient" },
            ] as { id: PatternColorMode; label: string }[]).map((m) => (
              <button
                key={m.id}
                onClick={() => setColorMode(m.id)}
                className={`px-4 py-2.5 text-[12px] tracking-[0.04em] transition-colors ${
                  config.colorMode === m.id
                    ? "bg-forest text-cream"
                    : "border border-charcoal/15 text-charcoal/75 hover:border-charcoal/40"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {(config.colorMode === "single" || config.colorMode === "multi") && (
            <div>
              <p className="mb-3 text-[12px] text-charcoal/60">
                {config.colorMode === "single" ? "Pilih satu warna ciprat." : "Pilih hingga 5 warna ciprat."}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {motifColorPresets.map((c) => {
                  const active = config.motifColors.map((x) => x.toLowerCase()).includes(c.hex.toLowerCase());
                  return (
                    <button
                      key={c.hex}
                      onClick={() => toggleMotifColor(c.hex)}
                      title={c.name}
                      className={`relative h-10 w-10 rounded-full border-2 transition-transform hover:scale-105 ${
                        active ? "border-forest scale-110" : "border-white ring-1 ring-charcoal/15"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {active && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <Check size={14} className={isLight(c.hex) ? "text-charcoal" : "text-white"} />
                        </span>
                      )}
                      <span className="sr-only">{c.name}</span>
                    </button>
                  );
                })}
                <label className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-dashed border-charcoal/35 bg-white text-charcoal/60 hover:border-charcoal/60">
                  <span className="text-lg leading-none">+</span>
                  <input
                    type="color"
                    value={config.motifColors[0] || "#E8D36A"}
                    onChange={(e) => toggleMotifColor(e.target.value)}
                    className="absolute inset-0 cursor-pointer opacity-0"
                    aria-label="Tambah warna custom"
                  />
                </label>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {config.motifColors.map((c, i) => (
                  <span key={c + i} className="inline-flex items-center gap-2 border border-charcoal/10 bg-white px-2.5 py-1 text-[11px] text-charcoal/70">
                    <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: c }} />
                    <span className="font-mono uppercase">{c}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {config.colorMode === "gradient" && (
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="label-field">Warna Awal</label>
                <div className="flex items-center gap-3">
                  <input type="color" value={config.gradientFrom} onChange={(e) => update("gradientFrom", e.target.value)} className="h-11 w-14 cursor-pointer border border-charcoal/15 bg-white p-1" />
                  <span className="font-mono text-[13px] uppercase text-charcoal/70">{config.gradientFrom}</span>
                </div>
              </div>
              <div>
                <label className="label-field">Warna Akhir</label>
                <div className="flex items-center gap-3">
                  <input type="color" value={config.gradientTo} onChange={(e) => update("gradientTo", e.target.value)} className="h-11 w-14 cursor-pointer border border-charcoal/15 bg-white p-1" />
                  <span className="font-mono text-[13px] uppercase text-charcoal/70">{config.gradientTo}</span>
                </div>
              </div>
              <div className="sm:col-span-2">
                <div className="h-10 w-full border border-charcoal/10" style={{ background: `linear-gradient(90deg, ${config.gradientFrom}, ${config.gradientTo})` }} />
              </div>
            </div>
          )}
        </section>

        {/* Step 5 */}
        <section className="border-b border-charcoal/10 pb-10">
          <StepHeading step={5} title="Pengaturan Tambahan" subtitle="Sesuaikan karakter cipratan agar sesuai dengan selera Anda." />
          <div className="space-y-6">
            <RangeField label="Kepadatan Motif" value={config.density} onChange={(v) => update("density", v)} minLabel="Jarang" maxLabel="Padat" />
            <RangeField label="Skala Motif" value={config.scale} onChange={(v) => update("scale", v)} minLabel="Halus" maxLabel="Besar" />
            <RangeField label="Intensitas Desain" value={config.intensity} onChange={(v) => update("intensity", v)} minLabel="Lembut" maxLabel="Tegas" />
            <div>
              <p className="label-field">Penempatan Motif</p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {placementOptions.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => update("placement", p.id)}
                    className={`border px-4 py-3 text-left transition-colors ${
                      config.placement === p.id ? "border-forest bg-forest text-cream" : "border-charcoal/15 bg-white hover:border-charcoal/35"
                    }`}
                  >
                    <span className="block text-[13px] font-medium">{p.label}</span>
                    <span className={`mt-1 block text-[10px] leading-4 ${config.placement === p.id ? "text-cream/70" : "text-charcoal/50"}`}>{p.note}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Step 6 */}
        <section>
          <StepHeading step={6} title="Generate Desain" subtitle="Kirim konfigurasi Anda dan lihat hasil pratinjau desain batik." />
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="inline-flex flex-1 items-center justify-center gap-3 bg-forest px-7 py-4 text-[12px] font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-[#2a3d2f] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} strokeWidth={1.5} />}
              {isGenerating ? "Generating Your Batik..." : "Generate My Batik"}
            </button>
            <button
              onClick={reset}
              type="button"
              className="inline-flex items-center justify-center gap-2 border border-charcoal/20 px-6 py-4 text-[12px] tracking-[0.12em] text-charcoal/75 uppercase hover:border-charcoal/40"
            >
              <RotateCcw size={14} /> Reset
            </button>
          </div>
          <p className="mt-4 text-[12px] leading-6 text-charcoal/50">
            *Pada tahap prototype, hasil yang ditampilkan adalah visualisasi simulasi berdasarkan konfigurasi Anda (belum terhubung ke API AI image generation).
          </p>
        </section>
      </div>

      {/* RIGHT: Preview */}
      <div className="lg:col-span-6">
        <div className="lg:sticky lg:top-24">
          <div className="border border-charcoal/10 bg-white p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-olive uppercase">Live Preview</p>
                <p className="mt-1 font-serif text-2xl text-charcoal">{selectedProduct?.name}</p>
              </div>
              <span className="rounded-full bg-cream px-3 py-1 text-[10px] tracking-[0.12em] text-charcoal/60 uppercase">
                Simulasi
              </span>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden border border-charcoal/8 bg-[#FBF8F3]">
              <BatikPreview config={config} className="h-full w-full" />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-charcoal/10 pt-5 text-[12px]">
              <div>
                <p className="text-charcoal/45 uppercase tracking-[0.12em] text-[10px]">Produk</p>
                <p className="mt-1 text-charcoal">{selectedProduct?.name}</p>
              </div>
              <div>
                <p className="text-charcoal/45 uppercase tracking-[0.12em] text-[10px]">Motif</p>
                <p className="mt-1 text-charcoal">{selectedMotif?.name}</p>
              </div>
              <div>
                <p className="text-charcoal/45 uppercase tracking-[0.12em] text-[10px]">Warna Dasar</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="inline-block h-4 w-4 rounded-full border border-charcoal/10" style={{ backgroundColor: config.baseColor }} />
                  <span className="font-mono uppercase text-charcoal/75">{config.baseColor}</span>
                </div>
              </div>
              <div>
                <p className="text-charcoal/45 uppercase tracking-[0.12em] text-[10px]">Mode Warna</p>
                <p className="mt-1 text-charcoal capitalize">{config.colorMode === "multi" ? "Multiple Colors" : config.colorMode === "single" ? "Single Color" : "Gradient"}</p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-[11px] leading-6 text-charcoal/45">
            Pratinjau ini adalah visualisasi konfigurasi (bukan foto produk jadi). Motif ciprat asli dibuat manual sehingga hasil akhir akan memiliki keunikan tersendiri.
          </p>
        </div>
      </div>
    </div>
  );
}

function RangeField({
  label,
  value,
  onChange,
  minLabel,
  maxLabel,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  minLabel: string;
  maxLabel: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="label-field mb-0">{label}</label>
        <span className="text-[12px] tabular-nums text-charcoal/55">{value}%</span>
      </div>
      <input
        type="range"
        min={10}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#344B3A]"
      />
      <div className="mt-1 flex justify-between text-[10px] tracking-[0.06em] text-charcoal/40 uppercase">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

function isLight(hex: string): boolean {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const luma = 0.299 * r + 0.587 * g + 0.114 * b;
  return luma > 170;
}
