import React, { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import SectionTitle from "../components/common/SectionTitle";
import Button from "../components/common/Button";
import ScrollReveal from "../components/effects/ScrollReveal";
import { submitContactForm } from "../services/bookingService";

const initialForm = { name: "", email: "", phone: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    try {
      await submitContactForm(form);
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  }

  return (
    <PageTransition>
      <section className="bg-midnight pb-24 pt-36">
        <div className="container-premium grid grid-cols-1 gap-16 lg:grid-cols-2">
          <ScrollReveal>
            <SectionTitle eyebrow="Hubungi Kami" title="Kami Siap Melayani Anda" />
            <p className="mt-6 max-w-md leading-relaxed text-platinum/80">
              Jika Anda memiliki pertanyaan tentang sewa mobil premium atau ingin memesan armada kami, tim profesional kami siap melayani kebutuhan Anda kapan saja.
            </p>

            <div className="mt-10 space-y-6">
              <ContactItem icon={Phone} label="0857-1047-5890" />
              <ContactItem icon={Mail} label="fahrizalfahrizal2018@gmail.com" />
              <ContactItem
                icon={MapPin}
                label="Jakarta, Indonesia"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="glass-card rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input name="name" label="Nama Lengkap" value={form.name} onChange={handleChange} required />
              <Input name="email" label="Email" type="email" value={form.email} onChange={handleChange} required />
              <Input name="phone" label="Nomor Telepon" value={form.phone} onChange={handleChange} />
              <Input name="subject" label="Subjek" value={form.subject} onChange={handleChange} />
              <div>
                <label className="mb-2 block text-sm text-platinum/70">Pesan</label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-steel bg-graphite px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <Button type="submit" variant="primary" className="w-full" disabled={status === "submitting"}>
                {status === "submitting" ? "Mengirim…" : "Kirim Pesan"}
              </Button>

              {status === "success" && (
                <p className="text-sm text-emerald-400">
                  Terima kasih — kami akan segera menghubungi Anda.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-rose-400">
                  Terjadi kesalahan. Silakan coba lagi.
                </p>
              )}
            </form>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}

function ContactItem({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/10 text-gold">
        <Icon size={18} />
      </span>
      <span className="text-platinum/80">{label}</span>
    </div>
  );
}

function Input({ name, label, type = "text", value, onChange, required }) {
  return (
    <div>
      <label className="mb-2 block text-sm text-platinum/70">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-lg border border-steel bg-graphite px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
      />
    </div>
  );
}
