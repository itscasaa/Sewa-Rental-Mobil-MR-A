import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import ScrollReveal from "../effects/ScrollReveal";

export default function TestDriveCTA() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-charcoal to-midnight py-24">
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial-glow blur-3xl" />

      <ScrollReveal className="container-premium relative text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          Experience It Yourself
        </p>
        <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold text-ivory sm:text-5xl">
          Feel the Power Before You Decide
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-platinum/80">
          Schedule a private test drive with one of our specialists and
          experience your next vehicle on the open road.
        </p>
        <Button
          variant="primary"
          className="mt-10"
          onClick={() => navigate("/test-drive")}
        >
          Book Your Test Drive
        </Button>
      </ScrollReveal>
    </section>
  );
}
