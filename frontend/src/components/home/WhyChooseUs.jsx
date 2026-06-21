import React from "react";
import { ShieldCheck, Award, Headset, Wrench } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import ScrollReveal from "../effects/ScrollReveal";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Kualitas Terjamin",
    description:
      "Setiap armada kami dirawat secara berkala serta dijaga kebersihan dan kewangian kabinnya.",
  },
  {
    icon: Award,
    title: "Layanan Profesional",
    description:
      "Didukung oleh driver berpengalaman yang mengutamakan keselamatan dan ketepatan waktu.",
  },
  {
    icon: Headset,
    title: "Pemesanan Mudah",
    description:
      "Proses booking yang cepat dan transparan via WhatsApp kapan saja Anda butuhkan.",
  },
  {
    icon: Wrench,
    title: "Layanan Lengkap",
    description:
      "Paket sewa all-in (mobil, driver, dan BBM) memudahkan perjalanan bisnis atau wisata Anda.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-charcoal py-24">
      <div className="container-premium">
        <SectionTitle
          eyebrow="Mengapa Memilih Kami"
          title="Keunggulan dalam Setiap Layanan"
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <ScrollReveal
              key={reason.title}
              delay={i * 0.1}
              className="glass-card rounded-2xl p-8 text-center"
            >
              <reason.icon className="mx-auto mb-5 h-9 w-9 text-gold" strokeWidth={1.5} />
              <h3 className="mb-2 text-lg font-semibold text-ivory">
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed text-platinum/70">
                {reason.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
