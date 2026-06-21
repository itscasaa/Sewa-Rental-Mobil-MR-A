import React from "react";
import { Link } from "react-router-dom";
import { Users, Info, MessageSquare, PhoneCall } from "lucide-react";
import { formatCurrency } from "../../utils/formatCurrency";
import { whatsappLink, DEALER_WHATSAPP_NUMBER } from "../../utils/whatsappLink";

export default function VehicleCard({ car }) {
  const customWhatsAppMessage = `Halo Mr A Rent Car, saya ingin booking sewa mobil ${car.name}. Mohon info harga dan ketersediaan tanggal.`;
  const bookingLink = whatsappLink(DEALER_WHATSAPP_NUMBER, customWhatsAppMessage);

  return (
    <div className="group relative bg-white rounded-2xl border border-steel overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Car Image Frame */}
      <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-charcoal">
        <img
          src={car.mainImage}
          alt={car.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          onError={(e) => {
            // Fallback gradient in case generated images are not built yet
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />
        {/* Fallback Display */}
        <div className="hidden absolute inset-0 bg-gradient-to-tr from-[#111111] via-[#2A2A30] to-[#9C7F3A] flex-col justify-center items-center text-white p-4 text-center">
          <span className="font-display font-bold text-lg">{car.name}</span>
          <span className="text-xs text-gold mt-2 uppercase tracking-widest">Premium Fleet</span>
        </div>

        {/* Feature badge: Seats */}
        <span className="absolute left-4 top-4 bg-black/70 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1">
          <Users size={12} className="text-gold" />
          {car.seatCapacity} Seats
        </span>

        {/* Status badge */}
        <span className="absolute right-4 top-4 bg-[#C99700] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md uppercase tracking-wider">
          All-In Service
        </span>
      </div>

      {/* Card Info Content */}
      <div className="p-6 space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-gold">
            {car.brand}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-ivory line-clamp-1 group-hover:text-gold transition-colors">
            {car.name}
          </h3>
        </div>

        {/* Package Inclusions */}
        <div className="bg-charcoal border border-steel/50 rounded-xl p-3.5 space-y-2">
          <p className="text-[11px] uppercase tracking-wider text-platinum font-bold">
            Sudah Termasuk:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {car.includes.map((inc) => (
              <span
                key={inc}
                className="bg-white border border-steel text-[10px] font-bold text-ivory px-2.5 py-1 rounded-md"
              >
                ✓ {inc}
              </span>
            ))}
          </div>
        </div>

        {/* Price Tag */}
        <div className="flex justify-between items-baseline pt-2 border-t border-steel/60">
          <span className="text-xs text-platinum font-semibold">Harga Sewa</span>
          <div className="text-right">
            <span className="font-display text-2xl font-bold text-[#C99700]">
              {formatCurrency(car.price)}
            </span>
            <span className="text-[11px] text-platinum font-semibold block">/ Hari (12 Jam)</span>
          </div>
        </div>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-3 gap-2 pt-2">
          {/* Booking Button (Primary WhatsApp) */}
          <a
            href={bookingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg bg-gold text-white text-xs font-bold py-3 transition-colors duration-200 hover:bg-[#b08400] text-center shadow-sm"
          >
            <MessageSquare size={13} />
            Booking
          </a>

          {/* Call Now Button */}
          <a
            href="tel:085710475890"
            className="flex items-center justify-center rounded-lg bg-ivory text-white text-xs font-bold py-3 transition-colors duration-200 hover:bg-gold text-center"
            title="Telepon Sekarang"
          >
            <PhoneCall size={13} />
          </a>
        </div>

        {/* Info Detail Link */}
        <div className="text-center pt-1.5">
          <Link
            to={`/cars/${car.slug}`}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-platinum hover:text-gold uppercase tracking-wider transition-colors"
          >
            <Info size={12} />
            Info Detail Harga
          </Link>
        </div>

      </div>
    </div>
  );
}
