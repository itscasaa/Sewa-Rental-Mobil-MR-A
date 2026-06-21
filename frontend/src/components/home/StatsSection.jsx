import React from "react";
import { Award, Users, Calendar, ShieldCheck } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      id: 1,
      icon: <Award className="h-8 w-8 text-gold" />,
      number: "2+",
      label: "Tahun Pengalaman",
      description: "Menghadirkan kenyamanan sejak 2024"
    },
    {
      id: 2,
      icon: <Users className="h-8 w-8 text-gold" />,
      number: "1.5k+",
      label: "Klien Merasa Puas",
      description: "Dari kalangan korporat hingga personal"
    },
    {
      id: 3,
      icon: <Calendar className="h-8 w-8 text-gold" />,
      number: "500+",
      label: "Event Sukses",
      description: "Wedding, VIP escort, dan konferensi"
    },
    {
      id: 4,
      icon: <ShieldCheck className="h-8 w-8 text-gold" />,
      number: "99%",
      label: "Kepuasan Pelanggan",
      description: "Berdasarkan penilaian ulasan klien"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-charcoal text-ivory border-y border-steel/50">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gold bg-gold/10 px-4 py-1 rounded-full border border-gold/20">
            All In One Service
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ivory">
            Sewa Mobil + Driver + Bahan Bakar
          </h2>
          <p className="text-sm text-platinum leading-relaxed">
            Nikmati kemudahan sewa tanpa pusing memikirkan biaya sopir dan bensin. Layanan kami transparan, tepercaya, dan profesional.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="bg-white border border-steel p-8 rounded-2xl text-center space-y-4 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="inline-flex p-3 rounded-full bg-charcoal border border-steel">
                {stat.icon}
              </div>
              <p className="font-display text-4xl font-bold text-ivory">
                {stat.number}
              </p>
              <div>
                <p className="text-sm font-bold text-ivory">{stat.label}</p>
                <p className="text-xs text-platinum mt-1">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
