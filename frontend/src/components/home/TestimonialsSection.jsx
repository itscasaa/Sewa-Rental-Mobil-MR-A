import React from "react";
import { Star, Quote } from "lucide-react";
import testimonials from "../../data/testimonials";

export default function TestimonialsSection() {
  return (
    <section id="testimonials-section" className="py-20 md:py-28 bg-white text-ivory">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gold">
            Testimoni
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ivory">
            Apa Kata Mereka
          </h2>
          <div className="w-16 h-1 bg-gold rounded-full mx-auto" />
          <p className="text-sm text-platinum leading-relaxed">
            Kepuasan pelanggan adalah prioritas utama kami. Berikut adalah pengalaman nyata dari para pelanggan setia Mr A Rent Car.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-charcoal border border-steel p-8 rounded-2xl relative space-y-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Quote Icon */}
              <Quote className="absolute right-6 top-6 h-8 w-8 text-gold/10" />

              {/* Stars Rating */}
              <div className="flex gap-1">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={15} className="fill-gold text-gold" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-sm leading-relaxed text-ivory font-medium italic relative z-10">
                "{item.text}"
              </p>

              {/* Reviewer Details */}
              <div className="border-t border-steel pt-4">
                <h4 className="text-sm font-bold text-ivory">{item.name}</h4>
                <p className="text-xs text-gold font-semibold">{item.location}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
