import React from "react";

export default function GallerySection() {
  const images = [
    {
      id: 1,
      src: "/images/cars/jakartarentcarlimousine-1.jpg",
      title: "Kabin VVIP Sprinter",
      tag: "Interior"
    },
    {
      id: 2,
      src: "/images/cars/jakartarentcarlimousine-2.jpg",
      title: "Wedding Car Service",
      tag: "Wedding"
    },
    {
      id: 3,
      src: "/images/cars/jakartarentcarlimousine-3.jpg",
      title: "Layanan Chauffeur VIP",
      tag: "Chauffeur"
    },
    {
      id: 4,
      src: "/images/cars/jakartarentcarlimousine-4.jpg",
      title: "Armada Premium Jakarta",
      tag: "Fleet"
    }
  ];

  return (
    <section id="gallery-section" className="py-20 md:py-28 bg-white text-ivory">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gold">
            Galeri
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ivory">
            Galeri Armada & Layanan
          </h2>
          <div className="w-16 h-1 bg-gold rounded-full mx-auto" />
          <p className="text-sm text-platinum leading-relaxed">
            Dokumentasi kualitas armada Mr A Rent Car serta kepuasan klien dalam berbagai agenda perjalanan bisnis maupun event mewah.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              className="group relative h-72 rounded-2xl overflow-hidden shadow-md bg-charcoal border border-steel"
            >
              <img
                src={img.src}
                alt={img.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              {/* Fallback Display */}
              <div className="hidden absolute inset-0 bg-gradient-to-tr from-[#111111] to-[#9C7F3A] flex-col justify-center items-center text-white p-4 text-center">
                <span className="font-display font-semibold text-lg">{img.title}</span>
                <span className="text-[10px] text-gold mt-1 uppercase tracking-widest">{img.tag}</span>
              </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                  {img.tag}
                </span>
                <h3 className="font-display text-lg font-bold text-white mt-1">
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
