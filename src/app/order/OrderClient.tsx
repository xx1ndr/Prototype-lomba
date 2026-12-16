"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { clearCart, getCart, saveCart, saveOrder, type CartItem } from "@/lib/store";
import { formatPrice } from "@/lib/format";

type Customer = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  note: string;
};

const emptyCustomer: Customer = { name: "", phone: "", email: "", address: "", city: "", note: "" };

export function OrderClient() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [customer, setCustomer] = useState<Customer>(emptyCustomer);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(getCart());
    setHydrated(true);
    const sync = () => setItems(getCart());
    window.addEventListener("cart-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("cart-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const total = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);

  function updateQty(id: string, delta: number) {
    const next = items.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i));
    setItems(next);
    saveCart(next);
  }
  function removeItem(id: string) {
    const next = items.filter((i) => i.id !== id);
    setItems(next);
    saveCart(next);
  }
  function setField<K extends keyof Customer>(key: K, value: Customer[K]) {
    setCustomer((p) => ({ ...p, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!customer.name.trim()) e.name = "Nama wajib diisi.";
    if (!customer.phone.trim()) e.phone = "Nomor telepon/WhatsApp wajib diisi.";
    if (!customer.address.trim()) e.address = "Alamat wajib diisi.";
    if (!customer.city.trim()) e.city = "Kota/Kabupaten wajib diisi.";
    if (items.length === 0) e.items = "Keranjang masih kosong.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const id = `ORD-${Date.now().toString(36).toUpperCase()}`;
    saveOrder({ id, createdAt: new Date().toISOString(), total, items, customer });
    clearCart();
    setItems([]);
    setSubmittedId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (submittedId) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 lg:px-8">
        <div className="border border-charcoal/10 bg-white px-6 py-14 text-center sm:px-10">
          <CheckCircle2 size={40} className="mx-auto text-forest" strokeWidth={1.5} />
          <p className="mt-6 text-[11px] tracking-[0.28em] text-olive uppercase">Permintaan Pesanan Diterima</p>
          <h2 className="mt-4 font-serif text-4xl text-charcoal">Terima kasih.</h2>
          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-8 text-charcoal/72">
            Permintaan pesanan Anda telah kami catat dengan nomor <span className="font-medium text-charcoal">{submittedId}</span>.
            Ini adalah tahap prototype — belum ada pembayaran online. Tim/UMKM Langitan akan menghubungi Anda untuk konfirmasi detail, ketersediaan, dan total akhir.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/collection" className="inline-flex items-center gap-2 bg-forest px-7 py-3.5 text-[12px] font-medium tracking-[0.16em] text-cream uppercase hover:bg-[#2a3d2f]">
              Lanjut Belanja
            </Link>
            <Link href="/customize" className="inline-flex items-center gap-2 border border-charcoal/30 px-7 py-3.5 text-[12px] font-medium tracking-[0.16em] text-charcoal uppercase hover:border-charcoal">
              Buat Desain Baru
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-10 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-14">
      {/* Items */}
      <div className="lg:col-span-7">
        <h2 className="font-serif text-2xl text-charcoal">Item Pesanan</h2>
        <p className="mt-2 text-[13px] text-charcoal/55">
          {hydrated ? `${items.length} item di keranjang` : "Memuat keranjang..."}
        </p>

        {!hydrated ? null : items.length === 0 ? (
          <div className="mt-10 border border-dashed border-charcoal/20 px-6 py-14 text-center">
            <ShoppingBag size={30} className="mx-auto text-charcoal/30" strokeWidth={1.2} />
            <p className="mt-4 font-serif text-2xl text-charcoal">Keranjang Anda kosong.</p>
            <p className="mt-2 text-[14px] text-charcoal/60">Jelajahi koleksi atau buat desain batik Anda sendiri.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/collection" className="bg-forest px-6 py-3 text-[11px] tracking-[0.14em] text-cream uppercase">Lihat Koleksi</Link>
              <Link href="/customize" className="border border-charcoal/25 px-6 py-3 text-[11px] tracking-[0.14em] text-charcoal uppercase">Buat Desain</Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 divide-y divide-charcoal/10 border-y border-charcoal/10">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 py-6 sm:gap-6">
                <div className="relative h-28 w-22 shrink-0 overflow-hidden bg-beige sm:h-32 sm:w-28">
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="112px" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] tracking-[0.14em] text-olive uppercase">{item.kind === "custom" ? "Desain Kustom" : "Koleksi"}</p>
                      <h3 className="mt-1 font-serif text-xl leading-tight text-charcoal">{item.name}</h3>
                      <div className="mt-2 space-y-0.5 text-[12px] text-charcoal/60">
                        {item.color && <p>Warna: {item.color}</p>}
                        {item.size && <p>Ukuran: {item.size}</p>}
                        {item.note && <p>{item.note}</p>}
                      </div>
                    </div>
                    <p className="text-[14px] text-charcoal">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-4">
                    <div className="inline-flex items-center border border-charcoal/15">
                      <button onClick={() => updateQty(item.id, -1)} className="inline-flex h-9 w-9 items-center justify-center text-charcoal/60 hover:bg-charcoal/5" aria-label="Kurangi">
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-[13px]">{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="inline-flex h-9 w-9 items-center justify-center text-charcoal/60 hover:bg-charcoal/5" aria-label="Tambah">
                        <Plus size={14} />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="inline-flex items-center gap-1.5 text-[12px] text-charcoal/45 hover:text-terracotta">
                      <Trash2 size={14} /> Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {errors.items && <p className="mt-3 text-[12px] text-terracotta">{errors.items}</p>}
      </div>

      {/* Form */}
      <div className="lg:col-span-5">
        <div className="border border-charcoal/10 bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-charcoal">Informasi Pemesan</h2>
          <p className="mt-2 text-[13px] leading-6 text-charcoal/60">
            Isi data Anda agar kami bisa menghubungi Anda untuk konfirmasi pesanan.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <Field label="Nama Lengkap *" error={errors.name}>
              <input className="input-field" value={customer.name} onChange={(e) => setField("name", e.target.value)} placeholder="Nama Anda" />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="No. WhatsApp / Telepon *" error={errors.phone}>
                <input className="input-field" value={customer.phone} onChange={(e) => setField("phone", e.target.value)} placeholder="08xxxxxxxxxx" />
              </Field>
              <Field label="Email (opsional)" error={errors.email}>
                <input className="input-field" type="email" value={customer.email} onChange={(e) => setField("email", e.target.value)} placeholder="nama@email.com" />
              </Field>
            </div>
            <Field label="Kota / Kabupaten *" error={errors.city}>
              <input className="input-field" value={customer.city} onChange={(e) => setField("city", e.target.value)} placeholder="Contoh: Magetan" />
            </Field>
            <Field label="Alamat Lengkap *" error={errors.address}>
              <textarea className="input-field min-h-[96px] resize-y" value={customer.address} onChange={(e) => setField("address", e.target.value)} placeholder="Alamat penerima / pengambilan" />
            </Field>
            <Field label="Catatan Pesanan (opsional)">
              <textarea className="input-field min-h-[80px] resize-y" value={customer.note} onChange={(e) => setField("note", e.target.value)} placeholder="Ukuran khusus, catatan motif, atau permintaan lain..." />
            </Field>

            <div className="border-t border-charcoal/10 pt-6">
              <div className="flex items-center justify-between text-[14px]">
                <span className="text-charcoal/65">Subtotal</span>
                <span className="text-charcoal">{formatPrice(total)}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-[14px]">
                <span className="text-charcoal/65">Pengiriman</span>
                <span className="text-[12px] text-charcoal/55">Dikonfirmasi via WhatsApp</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-charcoal/10 pt-4">
                <span className="font-medium text-charcoal">Total Estimasi</span>
                <span className="font-serif text-2xl text-charcoal">{formatPrice(total)}</span>
              </div>
              <p className="mt-3 text-[11px] leading-6 text-charcoal/45">
                *Prototype: tidak ada pembayaran online. Tombol di bawah mengirim permintaan pesanan (mock) untuk dikonfirmasi oleh UMKM.
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-3 bg-forest px-7 py-4 text-[12px] font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-[#2a3d2f]"
            >
              Kirim Permintaan Pesanan
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="label-field">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-[11px] text-terracotta">{error}</p>}
    </div>
  );
}
