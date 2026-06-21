import React from "react";
import PageTransition from "../components/common/PageTransition";
import SectionTitle from "../components/common/SectionTitle";
import ParallaxImage from "../components/effects/ParallaxImage";
import ScrollReveal from "../components/effects/ScrollReveal";
import WhyChooseUs from "../components/home/WhyChooseUs";

export default function About() {
  return (
    <PageTransition>
      <section className="bg-midnight pb-24 pt-36">
        <div className="container-premium grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <ScrollReveal>
            <SectionTitle
              eyebrow="Tentang Kami"
              title="Layanan Sewa Mobil Premium Kelas VIP"
            />
            <p className="mt-6 leading-relaxed text-platinum/80">
              Mr A Rent Car didirikan dengan komitmen untuk menghadirkan kenyamanan dan keanggunan dalam setiap perjalanan Anda. Kami menyediakan jasa sewa mobil mewah all-in (sudah termasuk driver profesional dan bahan bakar) untuk menunjang segala kebutuhan perjalanan bisnis, dinas, VIP escort, wedding car, maupun kebutuhan personal Anda di wilayah Jakarta dan sekitarnya.
            </p>
            <p className="mt-4 leading-relaxed text-platinum/80">
              Setiap armada kami seperti Mercedes Benz Sprinter, S-Class, E-Class, dan V-Class selalu dirawat secara berkala di bengkel resmi serta dipastikan dalam keadaan bersih, harum, dan siap menemani perjalanan eksklusif Anda.
            </p>
          </ScrollReveal>

          <ParallaxImage
            src="/images/cars/Rental-Mercy-S-Class-Jakarta.jpg"
            alt="Mr A Rent Car luxury fleet"
            className="h-[420px] w-full rounded-2xl"
          />
        </div>
      </section>

      <div id="showroom">
        <WhyChooseUs />
      </div>
    </PageTransition>
  );
}
