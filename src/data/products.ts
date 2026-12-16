export type Category = "Gamis" | "Baju Koko" | "Kemeja" | "Kain Batik";

export type ProductColor = {
  name: string;
  hex: string;
};

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  material: string;
  colors: ProductColor[];
  sizes: string[];
  image: string;
  images: string[];
  availability: "Ready Stock" | "Pre-Order";
  featured?: boolean;
  tag?: string;
};

export const categories: Category[] = ["Gamis", "Baju Koko", "Kemeja", "Kain Batik"];

export const products: Product[] = [
  {
    id: "gamis-sekar-langit",
    name: "Gamis Sekar Langit",
    category: "Gamis",
    price: 485000,
    description:
      "Gamis longgar bernuansa hangat dengan karakter ciprat Langitan yang ekspresif. Siluetnya jatuh anggun, cocok untuk acara keluarga maupun momen istimewa.",
    material: "Informasi material dapat dikonfirmasi langsung kepada UMKM Batik Ciprat Langitan.",
    colors: [
      { name: "Forest", hex: "#344B3A" },
      { name: "Terracotta", hex: "#B8755A" },
      { name: "Midnight", hex: "#292B25" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop",
      "/images/batik-ref-1.jpg",
      "/images/batik-ref-2.jpg",
    ],
    availability: "Ready Stock",
    featured: true,
    tag: "Signature",
  },
  {
    id: "gamis-puspita-simbatan",
    name: "Gamis Puspita Simbatan",
    category: "Gamis",
    price: 525000,
    description:
      "Potongan gamis modern dengan permainan warna ciprat yang hidup. Dirancang untuk Anda yang ingin tampil tenang namun tetap berkarakter.",
    material: "Informasi material dapat dikonfirmasi langsung kepada UMKM Batik Ciprat Langitan.",
    colors: [
      { name: "Olive", hex: "#788267" },
      { name: "Cream", hex: "#E8DFD0" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop",
      "/images/batik-ref-2.jpg",
      "/images/batik-ref-3.jpg",
    ],
    availability: "Pre-Order",
    featured: true,
  },
  {
    id: "koko-ardi-langitan",
    name: "Koko Ardi Langitan",
    category: "Baju Koko",
    price: 395000,
    description:
      "Baju koko dengan aksen ciprat khas Langitan yang memberi kesan bersih dan berwibawa. Nyaman dipakai untuk ibadah, acara keluarga, hingga hari raya.",
    material: "Informasi material dapat dikonfirmasi langsung kepada UMKM Batik Ciprat Langitan.",
    colors: [
      { name: "Charcoal", hex: "#292B25" },
      { name: "Forest", hex: "#344B3A" },
      { name: "Navy", hex: "#2E3A4A" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop",
      "/images/batik-ref-3.jpg",
      "/images/batik-ref-1.jpg",
    ],
    availability: "Ready Stock",
    featured: true,
    tag: "Favorit",
  },
  {
    id: "koko-santika-hitam",
    name: "Koko Santika Hitam",
    category: "Baju Koko",
    price: 415000,
    description:
      "Koko warna gelap dengan percikan warna hangat khas ciprat Simbatan. Memberi kesan modern tanpa meninggalkan akar tradisi.",
    material: "Informasi material dapat dikonfirmasi langsung kepada UMKM Batik Ciprat Langitan.",
    colors: [
      { name: "Black", hex: "#1A1A1A" },
      { name: "Deep Green", hex: "#2F3E34" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?q=80&w=1200&auto=format&fit=crop",
      "/images/batik-ref-1.jpg",
      "/images/batik-ref-2.jpg",
    ],
    availability: "Ready Stock",
  },
  {
    id: "kemeja-bumi-magetan",
    name: "Kemeja Bumi Magetan",
    category: "Kemeja",
    price: 365000,
    description:
      "Kemeja batik ciprat dengan karakter warna tanah yang hangat. Versatile untuk kerja, acara santai, maupun pertemuan penting.",
    material: "Informasi material dapat dikonfirmasi langsung kepada UMKM Batik Ciprat Langitan.",
    colors: [
      { name: "Terracotta", hex: "#B8755A" },
      { name: "Olive", hex: "#788267" },
      { name: "Indigo", hex: "#3F5270" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop",
      "/images/batik-ref-2.jpg",
      "/images/batik-ref-3.jpg",
    ],
    availability: "Ready Stock",
    featured: true,
    tag: "Baru",
  },
  {
    id: "kemeja-laras-sore",
    name: "Kemeja Laras Sore",
    category: "Kemeja",
    price: 345000,
    description:
      "Kemeja dengan cipratan lembut bernuansa sore. Pilihan tepat untuk tampilan kasual yang tetap berkelas.",
    material: "Informasi material dapat dikonfirmasi langsung kepada UMKM Batik Ciprat Langitan.",
    colors: [
      { name: "Sand", hex: "#D8C9AE" },
      { name: "Forest", hex: "#344B3A" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?q=80&w=1200&auto=format&fit=crop",
      "/images/batik-ref-3.jpg",
      "/images/batik-ref-1.jpg",
    ],
    availability: "Pre-Order",
  },
  {
    id: "kain-ciprat-murni",
    name: "Kain Batik Ciprat Murni",
    category: "Kain Batik",
    price: 275000,
    description:
      "Kain batik ciprat Langitan dengan karakter cipratan bebas yang autentik. Setiap helai membawa keunikan motifnya sendiri, cocok untuk dijahit sesuai selera.",
    material: "Informasi material dapat dikonfirmasi langsung kepada UMKM Batik Ciprat Langitan.",
    colors: [
      { name: "Dark Base", hex: "#292B25" },
      { name: "Warm Base", hex: "#6B4C3B" },
    ],
    sizes: ["± 2.1 m x 1.1 m"],
    image: "/images/batik-ref-1.jpg",
    images: ["/images/batik-ref-1.jpg", "/images/batik-ref-2.jpg", "/images/batik-ref-3.jpg"],
    availability: "Ready Stock",
    featured: true,
    tag: "Asli Langitan",
  },
  {
    id: "kain-ciprat-pelangi",
    name: "Kain Batik Ciprat Pelangi",
    category: "Kain Batik",
    price: 295000,
    description:
      "Perpaduan cipratan warna kuning, hijau, merah, dan biru di atas dasar gelap. Menampilkan jiwa ekspresif Batik Ciprat Simbatan yang paling otentik.",
    material: "Informasi material dapat dikonfirmasi langsung kepada UMKM Batik Ciprat Langitan.",
    colors: [
      { name: "Multi Color", hex: "#B8755A" },
      { name: "Blue Accent", hex: "#4A7A9B" },
    ],
    sizes: ["± 2.1 m x 1.1 m"],
    image: "/images/batik-ref-2.jpg",
    images: ["/images/batik-ref-2.jpg", "/images/batik-ref-1.jpg", "/images/batik-ref-3.jpg"],
    availability: "Ready Stock",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
