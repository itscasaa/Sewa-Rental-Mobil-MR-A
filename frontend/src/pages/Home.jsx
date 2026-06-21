import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageTransition from "../components/common/PageTransition";
import Hero from "../components/home/Hero";
import StatsSection from "../components/home/StatsSection";
import FleetSection from "../components/home/FleetSection";
import ServicesSection from "../components/home/ServicesSection";
import TestimonialsSection from "../components/home/TestimonialsSection";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, [location]);

  return (
    <PageTransition>
      <main className="bg-white">
        <Hero />
        <StatsSection />
        <FleetSection />
        <ServicesSection />
        <TestimonialsSection />
      </main>
    </PageTransition>
  );
}
