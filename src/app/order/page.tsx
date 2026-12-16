import { OrderClient } from "./OrderClient";

export const metadata = {
  title: "Pesanan — Langitan AI Studio",
  description: "Tinjau dan kirim permintaan pesanan Batik Ciprat Langitan Anda.",
};

export default function OrderPage() {
  return (
    <main className="bg-cream">
      <div className="border-b border-charcoal/10 bg-[#FBF8F3] px-5 py-12 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-medium tracking-[0.3em] text-olive uppercase">Pemesanan</p>
          <h1 className="mt-4 font-serif text-4xl text-charcoal sm:text-5xl">Pesanan Anda.</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-8 text-charcoal/72">
            Tinjau item Anda, lengkapi informasi pemesan, lalu kirim permintaan pesanan. Tim/UMKM
            Langitan akan menghubungi Anda untuk konfirmasi detail dan ketersediaan.
          </p>
        </div>
      </div>
      <OrderClient />
    </main>
  );
}
