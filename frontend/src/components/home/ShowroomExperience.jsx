import React from "react";
import SectionTitle from "../common/SectionTitle";
import ParallaxImage from "../effects/ParallaxImage";
import AnimatedCounter from "../effects/AnimatedCounter";
import ScrollReveal from "../effects/ScrollReveal";

const stats = [
  { value: 18, suffix: "+", label: "Years of Excellence" },
  { value: 2400, suffix: "+", label: "Vehicles Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 12, suffix: "", label: "Premium Brands" },
];

export default function ShowroomExperience() {
  return (
    <section className="relative overflow-hidden bg-midnight py-24">
      <div className="container-premium grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <ScrollReveal>
          <SectionTitle
            eyebrow="The Showroom"
            title="A Space Built for the Discerning Eye"
          />
          <p className="mt-6 max-w-md text-base leading-relaxed text-platinum/80">
            Step into 30,000 square feet of curated automotive artistry.
            Every vehicle is presented under gallery lighting, inviting you
            to experience true craftsmanship up close.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl font-semibold text-gold">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm text-platinum/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ParallaxImage
          src="/images/showroom/showroom-floor.jpg"
          alt="Interior of the premium car showroom"
          strength={60}
          className="h-[480px] w-full rounded-2xl"
        />
      </div>
    </section>
  );
}
