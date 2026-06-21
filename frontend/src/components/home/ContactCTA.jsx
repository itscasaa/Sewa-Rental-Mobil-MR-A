import React, { useState } from "react";
import { MessageSquare, PhoneCall } from "lucide-react";
import { whatsappLink, DEALER_WHATSAPP_NUMBER } from "../../utils/whatsappLink";

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    carType: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const customMessage = `Halo Mr A Rent Car, saya ingin booking sewa mobil:
- Nama: ${formData.name}
- Telepon: ${formData.phone}
- Pilihan Mobil: ${formData.carType}
- Tanggal Sewa: ${formData.date}
- Catatan Tambahan: ${formData.message || "-"}`;
    
    const url = whatsappLink(DEALER_WHATSAPP_NUMBER, customMessage);
    window.open(url, "_blank");
  };

  return (
    <section id="contact-section" className="py-20 md:py-28 bg-[#111111] text-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Direct Call & CTA Content (col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gold block">
              Kontak
            </span>
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
              Jadilah saksi nyata kualitas sewa mobil premium kami
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
              Satu Solusi,<br />
              Semua Kebutuhan<br />
              Perjalanan Anda
            </h2>
            <div className="w-16 h-1 bg-gold rounded-full" />
            
            <p className="text-sm text-gray-300 leading-relaxed font-sans">
              Apapun acaranya, Mr A Rent Car siap melengkapi perjalanan Anda dengan layanan rental mobil premium dan pelayanan sopir yang profesional.
            </p>

            {/* Direct Contact Cards */}
            <div className="pt-6 space-y-4">
              <a
                href={`https://wa.me/${DEALER_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors"
              >
                <div className="p-3 bg-gold rounded-lg text-white">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold">WhatsApp Booking</p>
                  <p className="text-base font-bold text-gold">0857-1047-5890</p>
                </div>
              </a>

              <a
                href="tel:085710475890"
                className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors"
              >
                <div className="p-3 bg-white text-[#111111] rounded-lg">
                  <PhoneCall size={20} />
                </div>
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold">Call Now</p>
                  <p className="text-base font-bold text-white">0857-1047-5890</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form (col-span-7) */}
          <div className="lg:col-span-7 bg-white text-ivory rounded-3xl p-8 border border-steel shadow-xl">
            <h3 className="font-display text-2xl font-bold text-ivory mb-6">
              Formulir Pemesanan Sewa
            </h3>
            
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="form-name" className="block text-xs font-bold uppercase text-platinum mb-2">Nama Lengkap</label>
                  <input
                    id="form-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Nama Anda"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-steel/60 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="form-phone" className="block text-xs font-bold uppercase text-platinum mb-2">Nomor Telepon/WA</label>
                  <input
                    id="form-phone"
                    type="tel"
                    name="phone"
                    required
                    placeholder="Contoh: 08123456789"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-steel/60 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="form-carType" className="block text-xs font-bold uppercase text-platinum mb-2">Tipe Armada</label>
                  <select
                    id="form-carType"
                    name="carType"
                    required
                    value={formData.carType}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-steel/60 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold"
                  >
                    <option value="">-- Pilih Mobil --</option>
                    <option value="Mercedes Benz Sprinter VVIP 9 Seat">Sprinter VVIP 9 Seat</option>
                    <option value="Mercedes Benz Sprinter VIP 8 Seat">Sprinter VIP 8 Seat</option>
                    <option value="Mercedes Benz Sprinter Luxury 10 Seat">Sprinter Luxury 10 Seat</option>
                    <option value="Mercedes Benz S450 2022">S450 2022</option>
                    <option value="Mercedes Benz S450 2019">S450 2019</option>
                    <option value="Mercedes Benz E-Class">E-Class</option>
                    <option value="Mercedes Benz V-Class">V-Class</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="form-date" className="block text-xs font-bold uppercase text-platinum mb-2">Tanggal Sewa</label>
                  <input
                    id="form-date"
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-steel/60 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="form-message" className="block text-xs font-bold uppercase text-platinum mb-2">Catatan Tambahan (Opsional)</label>
                <textarea
                  id="form-message"
                  name="message"
                  rows="3"
                  placeholder="Contoh: Rute penjemputan bandara, durasi sewa, dll."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-charcoal border border-steel/60 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gold py-4 text-xs uppercase tracking-widest font-bold text-white transition-all duration-300 hover:bg-[#b08400] shadow-md"
              >
                Kirim Pemesanan via WhatsApp
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
