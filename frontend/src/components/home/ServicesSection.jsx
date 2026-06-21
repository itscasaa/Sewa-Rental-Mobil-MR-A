import React from "react";
import { Sparkles, CalendarCheck, ShieldAlert } from "lucide-react";

export default function ServicesSection() {
  const features = [
    {
      id: 1,
      icon: <img src="/images/cars/Mobil-Premium.png" alt="Mobil Premium" className="h-10 w-10 object-contain brightness-0" />,
      title: "Mobil Premium",
      description: "Menyediakan mobil mewah yang bersih, nyaman, wangi, dan selalu terawat secara rutin di bengkel resmi."
    },
    {
      id: 2,
      icon: <img src="/images/cars/All-In-Service.png" alt="All In Service" className="h-10 w-10 object-contain brightness-0" />,
      title: "All In Service",
      description: "Layanan sewa sudah termasuk sopir profesional dan bahan bakar (BBM). Tanpa repot, tanpa biaya tersembunyi."
    },
    {
      id: 3,
      icon: <img src="/images/cars/Profesional.png" alt="Profesional sopir" className="h-10 w-10 object-contain brightness-0" />,
      title: "Profesional",
      description: "Driver terlatih siap menjamin ketepatan waktu, rute terbaik, keamanan maksimal, dan kenyamanan perjalanan Anda."
    }
  ];

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-charcoal text-ivory border-y border-steel/50">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8 mb-16">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gold block">
              Sewa Mobil Premium
            </span>
            <p className="text-sm font-semibold text-platinum uppercase tracking-wider">
              All in driver dan bensin – tidak sewa lepas kunci
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-ivory leading-tight">
              Rental Mobil Premium Terbaik untuk Setiap Kebutuhan
            </h2>
          </div>
          <div className="flex-shrink-0">
            <button
              onClick={() => handleScroll("contact-section")}
              className="rounded-lg bg-gold px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#b08400] shadow-gold-glow uppercase tracking-wider"
            >
              Booking Now!
            </button>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat) => (
            <div
              key={feat.id}
              className="bg-white border border-steel p-8 rounded-2xl space-y-4 hover:shadow-md transition-shadow duration-300"
            >
              <div className="inline-flex p-3 rounded-xl bg-charcoal border border-steel">
                {feat.icon}
              </div>
              <h3 className="font-display text-xl font-bold text-ivory">
                {feat.title}
              </h3>
              <p className="text-sm text-platinum leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
