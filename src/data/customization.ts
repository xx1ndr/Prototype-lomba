export type ProductOption = {
  id: string;
  name: string;
  note: string;
};

export type MotifOption = {
  id: string;
  name: string;
  description: string;
  swatch: string[];
};

export const productOptions: ProductOption[] = [
  { id: "gamis", name: "Gamis", note: "Siluet panjang yang anggun" },
  { id: "baju-koko", name: "Baju Koko", note: "Rapi dan berwibawa" },
  { id: "kemeja", name: "Kemeja", note: "Versatile untuk berbagai momen" },
  { id: "kain-batik", name: "Kain Batik", note: "Bebas dijahit sesuai selera" },
];

export const baseColorPresets = [
  { name: "Charcoal", hex: "#292B25" },
  { name: "Forest", hex: "#344B3A" },
  { name: "Cream", hex: "#F5F1E8" },
  { name: "Terracotta", hex: "#B8755A" },
  { name: "Indigo", hex: "#3F5270" },
  { name: "Maroon", hex: "#6B2737" },
];

export const motifOptions: MotifOption[] = [
  {
    id: "ciprat-murni",
    name: "Ciprat Murni",
    description: "Cipratan bebas khas Simbatan, spontan dan ekspresif.",
    swatch: ["#E8D36A", "#B8755A", "#6FAF8A"],
  },
  {
    id: "meteor",
    name: "Meteor",
    description: "Cipratan memanjang seperti jejak meteor, dinamis dan tegas.",
    swatch: ["#E8D36A", "#D4D4D4", "#B8755A"],
  },
  {
    id: "guyuran",
    name: "Guyuran",
    description: "Guyuran warna mengalir alami, lembut namun berkarakter.",
    swatch: ["#7FB5D6", "#6FAF8A", "#E8D36A"],
  },
  {
    id: "gepyokan",
    name: "Gepyokan",
    description: "Tekstur gepyokan dengan ritme ciprat yang lebih padat.",
    swatch: ["#C96B5C", "#E8D36A", "#4A7A9B"],
  },
  {
    id: "custom",
    name: "Custom Pattern",
    description: "Arahkan AI dengan karakter ciprat sesuai imajinasi Anda.",
    swatch: ["#788267", "#B8755A", "#F5F1E8"],
  },
];

export const motifColorPresets = [
  { name: "Kuning", hex: "#E8D36A" },
  { name: "Merah Bata", hex: "#C96B5C" },
  { name: "Hijau", hex: "#6FAF8A" },
  { name: "Biru", hex: "#4A7A9B" },
  { name: "Putih", hex: "#F5F1E8" },
  { name: "Emas", hex: "#C89B3C" },
];

export type PatternColorMode = "single" | "multi" | "gradient";

export type CustomizationConfig = {
  productId: string;
  baseColor: string;
  motifId: string;
  colorMode: PatternColorMode;
  motifColors: string[];
  gradientFrom: string;
  gradientTo: string;
  density: number;
  scale: number;
  placement: "allover" | "center" | "border";
  intensity: number;
};

export const defaultCustomization: CustomizationConfig = {
  productId: "gamis",
  baseColor: "#292B25",
  motifId: "ciprat-murni",
  colorMode: "multi",
  motifColors: ["#E8D36A", "#C96B5C", "#6FAF8A"],
  gradientFrom: "#E8D36A",
  gradientTo: "#4A7A9B",
  density: 60,
  scale: 55,
  placement: "allover",
  intensity: 70,
};
