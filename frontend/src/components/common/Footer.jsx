import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-steel/60 bg-charcoal text-ivory">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 gap-12 py-16 px-4 md:px-8 md:grid-cols-4">
        {/* Brand Information */}
        <div className="space-y-4">
          <Link to="/">
            <img
              src="/images/cars/mra-rent-car-logo.png"
              alt="Mr A Rent Car Logo"
              className="h-16 w-auto object-contain"
            />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-platinum">
            Rental Mobil Premium Jakarta. Menyediakan layanan sewa mobil mewah kelas VIP untuk segala kebutuhan perjalanan eksklusif Anda.
          </p>
          <div className="mt-6 flex gap-4">
            <a href="#" aria-label="Instagram" className="text-platinum hover:text-gold transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" aria-label="Facebook" className="text-platinum hover:text-gold transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" aria-label="Youtube" className="text-platinum hover:text-gold transition-colors">
              <Youtube size={20} />
            </a>
            <a href="#" aria-label="Tiktok" className="text-platinum hover:text-gold transition-colors font-bold text-sm">
              TikTok
            </a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-gold">
            Menu
          </h4>
          <ul className="space-y-3">
            <li>
              <a href="#fleet-section" onClick={() => handleScroll("fleet-section")} className="text-sm text-platinum hover:text-gold transition-colors cursor-pointer">
                Tipe Mobil
              </a>
            </li>
            <li>
              <a href="#testimonials-section" onClick={() => handleScroll("testimonials-section")} className="text-sm text-platinum hover:text-gold transition-colors cursor-pointer">
                Testimoni
              </a>
            </li>
          </ul>
        </div>

        {/* Links Column 2: Services */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-gold">
            Layanan
          </h4>
          <ul className="space-y-3">
            <li className="text-sm text-platinum">Sewa Mobil Mewah</li>
            <li className="text-sm text-platinum">Sewa Mercedes Benz</li>
            <li className="text-sm text-platinum">Sewa Sprinter VIP</li>
            <li className="text-sm text-platinum">Sewa Mobil Wedding</li>
            <li className="text-sm text-platinum">Airport Transfer</li>
          </ul>
        </div>

        {/* Links Column 3: Contact */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-gold">
            Kontak Kami
          </h4>
          <ul className="space-y-3">
            <li>
              <p className="text-xs uppercase tracking-wider text-platinum/60">Let's Booking</p>
              <a href="https://wa.me/6285710475890" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:text-gold transition-colors">
                0857-1047-5890
              </a>
            </li>
            <li>
              <p className="text-xs uppercase tracking-wider text-platinum/60">Email</p>
              <a href="mailto:fahrizalfahrizal2018@gmail.com" className="text-sm font-semibold hover:text-gold transition-colors">
                fahrizalfahrizal2018@gmail.com
              </a>
            </li>
            <li>
              <p className="text-xs uppercase tracking-wider text-platinum/60 font-semibold text-gold">Mr A Rent Car</p>
              <p className="text-sm text-platinum">Jakarta, Indonesia</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-steel/60 py-6 bg-white/5">
        <p className="max-w-[1200px] mx-auto text-center text-xs text-platinum px-4">
          © {year} Mr A Rent Car. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
