import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Us — Langitan AI Studio",
  description: "Cerita Batik Ciprat Langitan Simbatan, Magetan — warisan, pemberdayaan, dan inovasi.",
};

const values = [
  {
    title: "Warisan yang Hidup",
    text: "Batik ciprat Simbatan membawa karakter cipratan warna yang bebas dan ekspresif. Kami menjaga keunikannya tetap hidup di setiap karya.",
  },
  {
    title: "Pemberdayaan Lokal",
    text: "Setiap produk melibatkan pengrajin lokal Magetan. Langitan hadir untuk memperluas pasar mereka tanpa meninggalkan nilai gotong royong.",
  },
  {
    title: "Personalisasi Bermakna",
    text: "Melalui AI Studio, pelanggan ikut mengambil peran dalam proses kreatif — merancang batik yang mencerminkan diri mereka sendiri.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-cream">
      {/* Hero */}
      <section className="border-b border-charcoal/10 bg-[#FBF8F3]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 lg:grid-cols-12 lg:items-end lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.3em] text-olive uppercase">Tentang Langitan</p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.05] text-charcoal sm:text-5xl lg:text-6xl">
              Warisan batik,
              <br />
              <span className="italic text-forest">dibawa ke masa kini.</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-8 text-charcoal/75">
              Langitan AI Studio adalah ruang bertemu antara tradisi Batik Ciprat Simbatan, Magetan,
              dan teknologi yang membuka cara baru untuk berkreasi.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-beige">
              <Image
                src="/images/batik-ref-1.jpg"
                alt="Kain Batik Ciprat Langitan Simbatan dengan cipratan warna ekspresif"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <p className="mt-3 text-[11px] tracking-[0.08em] text-charcoal/45">
              Foto referensi: Batik Ciprat Langitan Simbatan, Magetan.
            </p>
          </div>
          <div className="lg:col-span-6 lg:pt-6">
            <p className="text-[11px] font-medium tracking-[0.3em] text-olive uppercase">Cerita Kami</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-charcoal">Batik Ciprat Langitan Simbatan.</h2>
            <div className="mt-8 space-y-5 text-[15px] leading-8 text-charcoal/75">
              <p>
                Di Desa Simbatan, Kecamatan Nguntoronadi, Magetan, Jawa Timur, sekelompok pengrajin
                menghidupkan batik dengan cara yang berani: mencipratkan warna secara langsung ke
                atas kain. Hasilnya adalah <span className="text-charcoal">Batik Ciprat</span> — motif
                yang tidak bisa diduplikasi, karena setiap cipratan lahir dari momen dan gerak tangan yang unik.
              </p>
              <p>
                Warna-warna cerah seperti kuning, hijau, merah, dan biru menari di atas dasar kain
                gelap. Setiap helai membawa cerita spontanitas, keberanian, dan kehangatan masyarakat
                yang membuatnya.
              </p>
              <p>
                <span className="text-charcoal">Langitan AI Studio</span> lahir untuk membawa karya
                ini lebih jauh. Kami membangun platform digital yang membantu UMKM Batik Ciprat
                Langitan menjangkau lebih banyak orang, sekaligus memberi ruang bagi pelanggan untuk
                ikut merancang desain batik mereka sendiri.
              </p>
              <p>
                Teknologi di sini bukan pengganti tangan pengrajin — melainkan jembatan antara
                imajinasi Anda dan warisan yang telah lama tumbuh di Simbatan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#FBF8F3] px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.3em] text-olive uppercase">Nilai Kami</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-charcoal">Lebih dari sekadar batik.</h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.title} className="border-t border-charcoal/15 pt-6">
                <p className="font-serif text-lg text-olive/70">0{i + 1}</p>
                <h3 className="mt-3 font-serif text-2xl text-charcoal">{v.title}</h3>
                <p className="mt-3 text-[14px] leading-7 text-charcoal/72">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Images strip */}
      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-3">
          <div className="relative aspect-[4/5] overflow-hidden bg-beige">
            <Image src="/images/batik-ref-2.jpg" alt="Detail Batik Ciprat Langitan" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-beige">
            <Image src="/images/batik-ref-3.jpg" alt="Motif ciprat warna-warni Langitan" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-beige">
            <Image src="/images/batik-ref-1.jpg" alt="Kain Batik Ciprat Simbatan" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest px-5 py-16 text-cream lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl">Ciptakan batik versi Anda.</h2>
            <p className="mt-3 max-w-lg text-[15px] leading-7 text-cream/75">
              Bawa imajinasi Anda, biarkan warisan Langitan melengkapinya.
            </p>
          </div>
          <Link href="/customize" className="inline-flex items-center gap-3 bg-cream px-7 py-3.5 text-[12px] font-medium tracking-[0.16em] text-forest uppercase hover:bg-beige">
            Mulai di AI Studio <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
