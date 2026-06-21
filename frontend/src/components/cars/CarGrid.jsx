import React from "react";
import { motion } from "framer-motion";
import CarCard from "./CarCard";
import { staggerContainer, fadeUp } from "../../data/animationPresets";

export default function CarGrid({ cars = [] }) {
  if (!cars.length) {
    return (
      <div className="glass-card rounded-2xl p-12 text-center text-platinum/60">
        No vehicles match your search criteria.
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={staggerContainer(0.1)}
      className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
    >
      {cars.map((car) => (
        <motion.div key={car.id} variants={fadeUp}>
          <CarCard car={car} />
        </motion.div>
      ))}
    </motion.div>
  );
}
