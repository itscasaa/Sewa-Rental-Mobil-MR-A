import React from "react";
import vehicles from "../../data/vehicles";
import VehicleCard from "./VehicleCard";

export default function FleetSection() {
  return (
    <section id="fleet-section" className="py-20 md:py-28 bg-white text-ivory">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gold">
            Tipe Mobil
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ivory">
            Sewa Mobil Premium
          </h2>
          <div className="w-16 h-1 bg-gold rounded-full mx-auto" />
          <p className="text-sm text-platinum leading-relaxed">
            Pilih armada luxury car terbaik kami untuk menunjang kenyamanan perjalanan bisnis, wedding, event, atau wisata keluarga premium Anda di Jakarta.
          </p>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((car) => (
            <VehicleCard key={car.id} car={car} />
          ))}
        </div>

      </div>
    </section>
  );
}
