# Langitan AI Studio

Struktur awal website kustomisasi batik Ciprat Langitan Simbatan menggunakan
**Next.js (App Router) + TypeScript + Tailwind CSS v4**.

Fokus tahap awal: **UI/UX dan prototipe fitur kustomisasi**. Integrasi AI image
generation serta sistem pemesanan belum dipasang.

## Menjalankan

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned   # sekali saja di PowerShell
cd C:\langitan-ai-studio
npm install
npm run dev
```

Buka http://localhost:3000

## Struktur

```text
src/
├─ app/
│  ├─ api/generate/route.ts   # placeholder AI (belum memanggil model)
│  ├─ globals.css             # @import "tailwindcss" + tema warna
│  ├─ layout.tsx              # <html>, <body>, metadata
│  └─ page.tsx                # susunan halaman home
├─ components/
│  ├─ SiteHeader.tsx
│  ├─ Hero.tsx
│  ├─ ProductSelector.tsx
│  ├─ Customizer.tsx          # klien: pilihan produk/warna/motif/gradient
│  ├─ About.tsx               # teks kesimpulan proyek
│  ├─ Roadmap.tsx
│  └─ SiteFooter.tsx
└─ data/
   ├─ products.ts             # gamis, koko, kemeja, kain batik
   ├─ customization.ts        # warna dasar, motif, warna motif, gradient
   └─ content.ts              # teks Tentang + catatan pengembangan
public/images/                 # taruh foto produk & ilustrasi di sini
```

## Langkah berikutnya

1. Taruh gambar di `public/images/` dan sesuaikan path di `src/data/products.ts`.
2. Desain tiap layar di FigCraft, lalu terjemahkan ke kelas Tailwind.
3. Hubungkan `Customizer` ke `POST /api/generate`.
4. Ganti placeholder AI dengan image generation API sungguhan.
5. Tambahkan sistem pemesanan, keranjang, dan pembayaran.
