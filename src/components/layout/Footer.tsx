import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

function InstagramIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

const shopLinks = [
  { href: "/collection", label: "Semua Koleksi" },
  { href: "/collection?category=Gamis", label: "Gamis" },
  { href: "/collection?category=Baju+Koko", label: "Baju Koko" },
  { href: "/collection?category=Kemeja", label: "Kemeja" },
  { href: "/collection?category=Kain+Batik", label: "Kain Batik" },
];

const studioLinks = [
  { href: "/customize", label: "AI Design Studio" },
  { href: "/about", label: "Cerita Kami" },
  { href: "/contact", label: "Hubungi Kami" },
  { href: "/order", label: "Pesanan Anda" },
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
        {/* Brand */}
        <div className="lg:col-span-4">
          <p className="font-serif text-3xl tracking-[0.16em] text-cream">LANGITAN</p>
          <p className="mt-1 text-[10px] tracking-[0.35em] text-cream/60 uppercase">AI Studio</p>
          <p className="mt-6 max-w-sm text-[14px] leading-7 text-cream/75">
            Platform batik ciprat dari Simbatan, Magetan. Merayakan warisan, memberdayakan
            pengrajin lokal, dan mengajak Anda menciptakan desain batik yang personal.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Langitan"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-cream hover:text-cream"
            >
              <InstagramIcon size={17} />
            </a>
            <a
              href="mailto:hello@langitan.studio"
              aria-label="Email Langitan"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-cream hover:text-cream"
            >
              <Mail size={17} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Shop */}
        <div className="lg:col-span-2">
          <p className="text-[11px] font-medium tracking-[0.2em] text-cream/60 uppercase">Belanja</p>
          <ul className="mt-5 space-y-3">
            {shopLinks.map((link) => (
              <li key={link.href + link.label}>
                <Link href={link.href} className="text-[14px] text-cream/78 transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Studio */}
        <div className="lg:col-span-2">
          <p className="text-[11px] font-medium tracking-[0.2em] text-cream/60 uppercase">Studio</p>
          <ul className="mt-5 space-y-3">
            {studioLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[14px] text-cream/78 transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-4">
          <p className="text-[11px] font-medium tracking-[0.2em] text-cream/60 uppercase">Kontak</p>
          <ul className="mt-5 space-y-4 text-[14px] text-cream/78">
            <li className="flex gap-3">
              <MapPin size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-cream/55" />
              <span>Simbatan, Kecamatan Nguntoronadi, Magetan, Jawa Timur, Indonesia</span>
            </li>
            <li className="flex gap-3">
              <Phone size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-cream/55" />
              <span>+62 812-0000-0000</span>
            </li>
            <li className="flex gap-3">
              <Mail size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-cream/55" />
              <span>hello@langitan.studio</span>
            </li>
          </ul>
          <p className="mt-6 text-[12px] leading-6 text-cream/50">
            Jam operasional: Senin – Sabtu, 08.00 – 16.00 WIB.
          </p>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 py-5 text-[12px] text-cream/45 sm:flex-row sm:items-center lg:px-8">
          <p>© {new Date().getFullYear()} Langitan AI Studio. All rights reserved.</p>
          <p className="tracking-[0.04em]">Batik Ciprat Langitan Simbatan • Magetan, Jawa Timur</p>
        </div>
      </div>
    </footer>
  );
}
