import React from "react";
import { motion } from "framer-motion";
import { Car, CheckCircle2, Clock, DollarSign } from "lucide-react";
import AnimatedCounter from "../effects/AnimatedCounter";
import { staggerContainer, fadeUp } from "../../data/animationPresets";

/**
 * Top-of-dashboard stat cards with counter animations.
 * @param {Object} stats - { totalCars, available, pendingBookings, totalRevenue }
 */
export default function DashboardStats({ stats }) {
  const cards = [
    { label: "Total Vehicles", value: stats.totalCars, icon: Car, prefix: "" },
    {
      label: "Available Now",
      value: stats.available,
      icon: CheckCircle2,
      prefix: "",
    },
    {
      label: "Pending Bookings",
      value: stats.pendingBookings,
      icon: Clock,
      prefix: "",
    },
    {
      label: "Total Inventory Value",
      value: stats.totalRevenue,
      icon: DollarSign,
      prefix: "$",
    },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer(0.1)}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {cards.map((card) => (
        <motion.div
          key={card.label}
          variants={fadeUp}
          className="glass-card rounded-2xl p-6"
        >
          <card.icon className="mb-4 h-6 w-6 text-gold" />
          <p className="font-display text-3xl font-semibold text-ivory">
            <AnimatedCounter value={card.value} prefix={card.prefix} />
          </p>
          <p className="mt-1 text-sm text-platinum/60">{card.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
