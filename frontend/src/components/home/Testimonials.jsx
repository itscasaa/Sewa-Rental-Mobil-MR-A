import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Quote } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Daniel Whitfield",
    role: "S-Class Owner",
    quote:
      "The entire process felt effortless. From the first showroom visit to delivery, every detail was handled with genuine care.",
  },
  {
    name: "Amira Hassan",
    role: "911 Turbo S Owner",
    quote:
      "I've bought cars from dealers all over the world — this was, without question, the most premium experience I've had.",
  },
  {
    name: "Marcus Lindqvist",
    role: "Range Rover Owner",
    quote:
      "Their concierge team understood exactly what I needed. The test drive alone was worth the visit.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-charcoal py-24">
      <div className="container-premium">
        <SectionTitle
          eyebrow="Client Stories"
          title="Trusted by Discerning Drivers"
          align="center"
          className="mb-14"
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={32}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="pb-12"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <div className="glass-card h-full rounded-2xl p-8">
                <Quote className="mb-4 h-8 w-8 text-gold" strokeWidth={1.5} />
                <p className="text-platinum/85 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-medium text-ivory">{t.name}</p>
                  <p className="text-sm text-platinum/60">{t.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
