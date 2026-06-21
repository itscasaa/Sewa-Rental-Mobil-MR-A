import React from "react";

export default function Hero() {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero-section" 
      onClick={() => handleScroll("contact-section")}
      className="relative cursor-pointer w-full overflow-hidden bg-black"
      style={{ pt: "var(--top-bar-height, 38px)" }}
    >
      {/* Desktop Banner (md and up) */}
      <div className="hidden md:block w-full">
        <img
          src="/images/cars/Century-Car-Rental-Slider-1-OKE.jpg"
          alt="Mr A Rent Car Desktop Banner"
          className="w-full h-auto object-cover select-none"
        />
      </div>

      {/* Mobile Banner (sm/xs screens) */}
      <div className="block md:hidden w-full">
        <img
          src="/images/cars/Century-Car-Rental-mOBILE-1.jpg"
          alt="Mr A Rent Car Mobile Banner"
          className="w-full h-auto object-cover select-none"
        />
      </div>

      {/* Floating hints / subtle scroll indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center pointer-events-none">
        <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold font-sans">
          Klik untuk Booking
        </span>
        <div className="w-1 h-3 bg-gold/70 rounded-full mt-1 animate-bounce" />
      </div>
    </section>
  );
}
