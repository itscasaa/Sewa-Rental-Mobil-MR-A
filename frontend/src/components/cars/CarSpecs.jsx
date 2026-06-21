import React from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../../data/animationPresets";

/**
 * Stagger-animated specification grid for the Car Detail page.
 */
export default function CarSpecs({ car }) {
  const specs = [
    { label: "Model", value: car.model },
    { label: "Year", value: car.year },
    { label: "Transmission", value: car.transmission },
    { label: "Fuel Type", value: car.fuelType },
    { label: "Engine", value: car.engineCapacity },
    { label: "Color", value: car.color },
    { label: "Seats", value: `${car.seatCapacity} Seats` },
    { label: "Mileage", value: `${car.mileage.toLocaleString()} mi` },
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer(0.06)}
      className="grid grid-cols-2 gap-6 sm:grid-cols-4"
    >
      {specs.map((spec) => (
        <motion.div
          key={spec.label}
          variants={fadeUp}
          className="rounded-xl border border-steel/60 bg-graphite/50 p-4"
        >
          <p className="text-xs uppercase tracking-wider text-platinum/50">
            {spec.label}
          </p>
          <p className="mt-1 font-medium text-ivory">{spec.value}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
