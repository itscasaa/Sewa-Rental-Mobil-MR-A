import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Gauge, Fuel, Calendar } from "lucide-react";
import { formatCurrency, formatMileage } from "../../utils/formatCurrency";
import { cardHover } from "../../data/animationPresets";

const statusStyles = {
  available: "bg-emerald-500/15 text-emerald-400",
  reserved: "bg-amber-500/15 text-amber-400",
  sold: "bg-rose-500/15 text-rose-400",
};

export default function CarCard({ car }) {
  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={cardHover}
      className="glass-card group overflow-hidden rounded-2xl"
    >
      <Link to={`/cars/${car.slug}`}>
        <div className="relative overflow-hidden">
          <img
            src={car.mainImage}
            alt={car.name}
            className="h-56 w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-110"
          />
          <span
            className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyles[car.status]}`}
          >
            {car.status}
          </span>
        </div>

        <div className="p-6">
          <p className="text-xs uppercase tracking-wider text-gold">
            {car.brand}
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-ivory">
            {car.name}
          </h3>

          <div className="mt-4 flex items-center gap-4 text-xs text-platinum/60">
            <span className="flex items-center gap-1">
              <Calendar size={14} /> {car.year}
            </span>
            <span className="flex items-center gap-1">
              <Gauge size={14} /> {formatMileage(car.mileage)}
            </span>
            <span className="flex items-center gap-1">
              <Fuel size={14} /> {car.fuelType}
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-steel/60 pt-4">
            <p className="font-display text-2xl font-semibold text-gold">
              {formatCurrency(car.price)}
            </p>
            <span className="text-sm text-platinum/70 transition-colors group-hover:text-ivory">
              View Details →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
