"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((p) => ({ ...p, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!form.name.trim()) er.name = "Nama wajib diisi.";
    if (!form.message.trim()) er.message = "Pesan wajib diisi.";
    if (!form.phone.trim() && !form.email.trim()) er.contact = "Isi email atau nomor WhatsApp agar kami bisa membalas.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="mt-10 py-10 text-center">
        <CheckCircle2 size={36} className="mx-auto text-forest" strokeWidth={1.5} />
        <p className="mt-5 font-serif text-2xl text-charcoal">Pesan Anda tercatat.</p>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-7 text-charcoal/65">
          Terima kasih, {form.name.split(" ")[0]}. Ini adalah prototype — pesan belum dikirim ke server.
          Untuk kebutuhan nyata, hubungi UMKM Langitan melalui WhatsApp atau email yang tertera.
        </p>
        <button
          onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
          className="mt-8 text-[12px] tracking-[0.1em] text-forest underline underline-offset-4 uppercase"
        >
          Kirim pesan lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5">
      <div>
        <label className="label-field">Nama Lengkap *</label>
        <input className="input-field" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Nama Anda" />
        {errors.name && <p className="mt-1.5 text-[11px] text-terracotta">{errors.name}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-field">Email</label>
          <input className="input-field" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="nama@email.com" />
        </div>
        <div>
          <label className="label-field">No. WhatsApp / Telepon</label>
          <input className="input-field" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="08xxxxxxxxxx" />
        </div>
      </div>
      {errors.contact && <p className="-mt-2 text-[11px] text-terracotta">{errors.contact}</p>}
      <div>
        <label className="label-field">Subjek</label>
        <input className="input-field" value={form.subject} onChange={(e) => set("subject", e.target.value)} placeholder="Mis. Pertanyaan produk / Custom order" />
      </div>
      <div>
        <label className="label-field">Pesan *</label>
        <textarea className="input-field min-h-[140px] resize-y" value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="Tulis pesan Anda..." />
        {errors.message && <p className="mt-1.5 text-[11px] text-terracotta">{errors.message}</p>}
      </div>
      <p className="text-[11px] leading-6 text-charcoal/45">
        *Form ini adalah prototype (belum terhubung ke server email/CRM).
      </p>
      <button type="submit" className="inline-flex items-center justify-center bg-forest px-8 py-4 text-[12px] font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-[#2a3d2f]">
        Kirim Pesan
      </button>
    </form>
  );
}
