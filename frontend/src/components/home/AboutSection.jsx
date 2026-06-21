import React from "react";
import { CheckCircle } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about-section" className="py-20 md:py-28 bg-white text-ivory">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        
        {/* Left Side: Images Grid */}
        <div className="relative grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <img
              src="/images/cars/Rental-Mercy-S-Class-Jakarta.jpg"
              alt="Luxury Car Interior"
              className="h-64 w-full rounded-2xl object-cover shadow-lg"
            />
            <div className="bg-charcoal p-6 rounded-2xl border border-steel flex flex-col justify-center items-center text-center">
              <span className="text-4xl font-bold text-gold">100%</span>
              <span className="text-xs uppercase tracking-wider text-platinum font-semibold mt-2">Armada Prima & Wangi</span>
            </div>
          </div>
          <div className="space-y-4 pt-8">
            <div className="bg-gold text-white p-6 rounded-2xl flex flex-col justify-center items-center text-center shadow-gold-glow">
              <span className="text-4xl font-bold">VIP</span>
              <span className="text-xs uppercase tracking-wider opacity-90 font-semibold mt-2">Layanan Chauffeur</span>
            </div>
            <img
              src="/images/cars/Sewa-Mobil-Mewah-Jakarta.jpg"
              alt="Premium Car Fleet"
              className="h-64 w-full rounded-2xl object-cover shadow-lg"
            />
          </div>
        </div>

        {/* Right Side: Copywriting Content */}
        <div className="space-y-6">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gold">
            Sekilas Kami
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ivory leading-tight">
            Mr A Rent Car
          </h2>
          <div className="w-16 h-1 bg-gold rounded-full" />
          
          <p className="text-base text-platinum leading-relaxed">
            Mr A Rent Car adalah jasa rental mobil premium yang melayani kebutuhan perjalanan pribadi, bisnis, wedding, event, dan airport transfer di Jakarta. Kami menghadirkan armada pilihan yang bersih, nyaman, wangi, dan selalu dalam kondisi prima.
          </p>
          <p className="text-base text-platinum leading-relaxed">
            Dengan dukungan driver profesional, ramah, dan berpengalaman, Mr A Rent Car siap memberikan pengalaman perjalanan yang aman, elegan, dan tepat waktu untuk setiap kebutuhan Anda.
          </p>

          {/* Core Values List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-ivory">
              <CheckCircle size={18} className="text-gold flex-shrink-0" />
              <span>Driver Berpengalaman & Lisensi</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-ivory">
              <CheckCircle size={18} className="text-gold flex-shrink-0" />
              <span>Armada Selalu Bersih & Harum</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-ivory">
              <CheckCircle size={18} className="text-gold flex-shrink-0" />
              <span>Tepat Waktu & Amanah</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-ivory">
              <CheckCircle size={18} className="text-gold flex-shrink-0" />
              <span>Tanpa Biaya Tersembunyi</span>
            </div>
          </div>

          <div className="pt-6">
            <a
              href="#fleet-section"
              className="inline-flex items-center justify-center rounded-lg bg-[#111111] px-6 py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-gold"
            >
              Read More
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
