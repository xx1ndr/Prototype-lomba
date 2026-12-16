"use client";

import { useId, useMemo } from "react";
import type { CustomizationConfig } from "@/data/customization";

type Props = {
  config: CustomizationConfig;
  className?: string;
  showLabel?: boolean;
};

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function pickColors(config: CustomizationConfig): string[] {
  if (config.colorMode === "single") return [config.motifColors[0] || "#E8D36A"];
  if (config.colorMode === "gradient") return [config.gradientFrom, config.gradientTo, blend(config.gradientFrom, config.gradientTo)];
  return config.motifColors.length > 0 ? config.motifColors : ["#E8D36A"];
}

function blend(a: string, b: string): string {
  const pa = parseHex(a);
  const pb = parseHex(b);
  const m = (i: number) => Math.round((pa[i] + pb[i]) / 2).toString(16).padStart(2, "0");
  return `#${m(0)}${m(1)}${m(2)}`;
}
function parseHex(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

type Splat = { x: number; y: number; r: number; color: string; opacity: number; rx: number; ry: number; rot: number; streak?: boolean; dx?: number; dy?: number };

function generateSplats(config: CustomizationConfig, seed: number): Splat[] {
  const rand = mulberry32(seed);
  const colors = pickColors(config);
  const count = Math.round(18 + (config.density / 100) * 90);
  const baseR = 6 + (config.scale / 100) * 28;
  const opacityBase = 0.25 + (config.intensity / 100) * 0.55;
  const splats: Splat[] = [];

  const bounds = { xMin: 10, xMax: 90, yMin: 10, yMax: 92 };
  if (config.placement === "center") {
    bounds.xMin = 28; bounds.xMax = 72; bounds.yMin = 22; bounds.yMax = 72;
  } else if (config.placement === "border") {
    // handled by rejection
  }

  for (let i = 0; i < count * 2 && splats.length < count; i++) {
    const x = 5 + rand() * 90;
    const y = 5 + rand() * 90;
    if (config.placement === "center") {
      const dx = (x - 50) / 28;
      const dy = (y - 48) / 30;
      if (dx * dx + dy * dy > 1) continue;
    } else if (config.placement === "border") {
      const dx = Math.abs(x - 50) / 40;
      const dy = Math.abs(y - 50) / 45;
      if (dx < 0.65 && dy < 0.65) continue;
    }
    const r = baseR * (0.25 + rand() * 0.9);
    const color = colors[Math.floor(rand() * colors.length)];
    const opacity = Math.min(0.95, opacityBase * (0.5 + rand() * 0.7));
    const rx = r * (0.6 + rand() * 0.8);
    const ry = r * (0.4 + rand() * 0.8);
    const rot = rand() * 180;
    const isMeteor = config.motifId === "meteor" && rand() > 0.45;
    const isGuyur = config.motifId === "guyuran" && rand() > 0.55;
    splats.push({
      x, y, r, color, opacity, rx, ry, rot,
      streak: isMeteor || isGuyur,
      dx: isMeteor ? (rand() - 0.5) * 18 : isGuyur ? (rand() - 0.5) * 6 : 0,
      dy: isMeteor ? 10 + rand() * 22 : isGuyur ? 14 + rand() * 26 : 0,
    });
  }
  return splats;
}

function garmentPath(productId: string): string {
  switch (productId) {
    case "baju-koko":
      // koko top
      return "M30,12 L42,12 L50,20 L58,12 L70,12 L82,30 L74,36 L74,92 L26,92 L26,36 L18,30 Z";
    case "kemeja":
      return "M30,10 L42,10 L50,20 L58,10 L70,10 L86,28 L76,34 L76,92 L24,92 L24,34 L14,28 Z";
    case "kain-batik":
      return "M18,8 L82,8 L86,92 L14,92 Z";
    case "gamis":
    default:
      // long dress/gamis
      return "M34,10 L44,10 L50,18 L56,10 L66,10 L80,30 L72,36 L78,94 L22,94 L28,36 L20,30 Z";
  }
}

function collarPath(productId: string): string | null {
  switch (productId) {
    case "baju-koko":
      return "M44,12 L50,28 L56,12";
    case "kemeja":
      return "M42,10 L50,30 L58,10 M50,30 L50,52";
    case "kain-batik":
      return null;
    case "gamis":
    default:
      return "M44,10 L50,28 L56,10";
  }
}

function sleeveDetail(productId: string): string | null {
  if (productId === "kain-batik") return null;
  if (productId === "baju-koko") return "M26,70 L74,70";
  return null;
}

export function BatikPreview({ config, className = "", showLabel = true }: Props) {
  const uid = useId().replace(/:/g, "");
  const seed = useMemo(
    () => hashString(`${config.productId}|${config.motifId}|${config.baseColor}|${config.colorMode}|${config.motifColors.join(",")}|${config.gradientFrom}|${config.gradientTo}|${config.density}|${config.scale}|${config.placement}|${config.intensity}`),
    [config]
  );
  const splats = useMemo(() => generateSplats(config, seed), [config, seed]);
  const path = garmentPath(config.productId);
  const collar = collarPath(config.productId);
  const sleeve = sleeveDetail(config.productId);
  const clipId = `clip-${uid}`;
  const gradId = `grad-${uid}`;

  const productLabel: Record<string, string> = {
    gamis: "Gamis",
    "baju-koko": "Baju Koko",
    kemeja: "Kemeja",
    "kain-batik": "Kain Batik",
  };

  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label={`Pratinjau ${productLabel[config.productId] || "produk"} batik`}>
        <defs>
          <clipPath id={clipId}>
            <path d={path} />
          </clipPath>
          <linearGradient id={gradId} x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor={config.gradientFrom} stopOpacity="0.25" />
            <stop offset="100%" stopColor={config.gradientTo} stopOpacity="0.25" />
          </linearGradient>
          <filter id={`tex-${uid}`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="noise" seed={seed % 100} />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.08 0" result="softNoise" />
            <feBlend in="SourceGraphic" in2="softNoise" mode="multiply" />
          </filter>
        </defs>

        {/* background */}
        <rect x="0" y="0" width="100" height="100" fill="#F5F1E8" />

        {/* soft shadow */}
        <ellipse cx="50" cy="95" rx="26" ry="2.5" fill="#292B25" opacity="0.08" />

        {/* garment base */}
        <g clipPath={`url(#${clipId})`}>
          <path d={path} fill={config.baseColor} />
          {/* subtle fabric texture */}
          <rect x="0" y="0" width="100" height="100" fill={config.baseColor} filter={`url(#tex-${uid})`} opacity="0.5" />

          {/* gradient overlay for multi/gradient modes */}
          {(config.colorMode === "gradient" || config.colorMode === "multi") && (
            <rect x="0" y="0" width="100" height="100" fill={`url(#${gradId})`} />
          )}

          {/* splats */}
          <g>
            {splats.map((s, i) => (
              <g key={i} transform={`rotate(${s.rot} ${s.x} ${s.y})`}>
                <ellipse cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill={s.color} opacity={s.opacity} />
                <ellipse cx={s.x + s.rx * 0.25} cy={s.y - s.ry * 0.2} rx={s.rx * 0.45} ry={s.ry * 0.45} fill={s.color} opacity={s.opacity * 0.7} />
                {s.streak && (
                  <path
                    d={`M ${s.x} ${s.y} Q ${s.x + (s.dx || 0) * 0.5} ${s.y + (s.dy || 0) * 0.5} ${s.x + (s.dx || 0)} ${s.y + (s.dy || 0)}`}
                    stroke={s.color}
                    strokeWidth={Math.max(0.8, s.r * 0.18)}
                    strokeLinecap="round"
                    fill="none"
                    opacity={s.opacity * 0.8}
                  />
                )}
                {/* micro splatter */}
                <circle cx={s.x - s.rx * 0.8} cy={s.y + s.ry * 0.6} r={Math.max(0.4, s.r * 0.12)} fill={s.color} opacity={s.opacity * 0.6} />
                <circle cx={s.x + s.rx * 0.9} cy={s.y + s.ry * 0.3} r={Math.max(0.3, s.r * 0.1)} fill={s.color} opacity={s.opacity * 0.5} />
              </g>
            ))}
          </g>

          {/* fabric fold shading */}
          <path d={path} fill="none" stroke="#000" strokeOpacity="0.06" strokeWidth="1.5" />
          <path d="M50,18 L50,94" stroke="#000" strokeOpacity="0.04" strokeWidth="0.8" />
          <path d="M35,35 Q42,55 36,92" stroke="#fff" strokeOpacity="0.05" strokeWidth="1.2" fill="none" />
          <path d="M65,35 Q58,55 64,92" stroke="#000" strokeOpacity="0.04" strokeWidth="1.2" fill="none" />
        </g>

        {/* outline */}
        <path d={path} fill="none" stroke="#292B25" strokeOpacity="0.18" strokeWidth="0.8" />
        {collar && <path d={collar} fill="none" stroke="#F5F1E8" strokeOpacity="0.7" strokeWidth="0.9" strokeLinecap="round" />}
        {sleeve && <path d={sleeve} fill="none" stroke="#F5F1E8" strokeOpacity="0.35" strokeWidth="0.6" />}

        {/* kain batik fold lines */}
        {config.productId === "kain-batik" && (
          <g stroke="#000" strokeOpacity="0.06" strokeWidth="0.6" fill="none">
            <path d="M20,30 Q50,33 80,30" />
            <path d="M18,55 Q50,58 84,55" />
            <path d="M16,78 Q50,75 86,78" />
          </g>
        )}
      </svg>
      {showLabel && (
        <div className="pointer-events-none absolute bottom-3 left-3 bg-cream/90 px-3 py-1.5 text-[9px] tracking-[0.16em] text-charcoal/70 uppercase backdrop-blur-sm">
          Pratinjau Simulasi — {productLabel[config.productId] || "Produk"}
        </div>
      )}
    </div>
  );
}
