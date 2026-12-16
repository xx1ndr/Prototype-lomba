import { ContactForm } from "./ContactForm";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export const metadata = {
  title: "Contact — Langitan AI Studio",
  description: "Hubungi Langitan AI Studio / UMKM Batik Ciprat Langitan Simbatan, Magetan.",
};

export default function ContactPage() {
  return (
    <main className="bg-cream">
      <div className="border-b border-charcoal/10 bg-[#FBF8F3] px-5 py-14 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-medium tracking-[0.3em] text-olive uppercase">Kontak</p>
          <h1 className="mt-5 font-serif text-4xl text-charcoal sm:text-5xl lg:text-6xl">Hubungi kami.</h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-8 text-charcoal/72">
            Punya pertanyaan tentang produk, pemesanan, atau ingin berdiskusi soal desain kustom?
            Kami senang mendengar dari Anda.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-14 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-20">
        <div className="lg:col-span-5">
          <h2 className="font-serif text-3xl text-charcoal">Langitan AI Studio</h2>
          <p className="mt-4 text-[15px] leading-8 text-charcoal/72">
            UMKM Batik Ciprat Langitan Simbatan — Magetan, Jawa Timur.
          </p>

          <ul className="mt-10 space-y-6 text-[14px] text-charcoal/78">
            <li className="flex gap-4">
              <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-forest" />
              <div>
                <p className="font-medium text-charcoal">Alamat</p>
                <p className="mt-1 leading-7">Simbatan, Kecamatan Nguntoronadi,<br />Magetan, Jawa Timur, Indonesia</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Phone size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-forest" />
              <div>
                <p className="font-medium text-charcoal">Telepon / WhatsApp</p>
                <p className="mt-1">+62 812-0000-0000</p>
                <p className="mt-1 text-[12px] text-charcoal/50">(Nomor dapat diperbarui oleh UMKM)</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-forest" />
              <div>
                <p className="font-medium text-charcoal">Email</p>
                <p className="mt-1">hello@langitan.studio</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-forest" />
              <div>
                <p className="font-medium text-charcoal">Jam Operasional</p>
                <p className="mt-1">Senin – Sabtu, 08.00 – 16.00 WIB</p>
              </div>
            </li>
          </ul>

          <div className="mt-12 border-t border-charcoal/10 pt-8">
            <p className="text-[12px] leading-7 text-charcoal/55">
              Catatan: Informasi kontak di atas adalah placeholder untuk prototype. Silakan perbarui
              dengan kontak resmi UMKM Batik Ciprat Langitan Simbatan.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-charcoal/10 bg-white p-6 sm:p-8 lg:p-10">
            <h2 className="font-serif text-2xl text-charcoal">Kirim Pesan</h2>
            <p className="mt-2 text-[13px] leading-6 text-charcoal/60">
              Isi formulir di bawah ini dan kami akan segera merespons.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
