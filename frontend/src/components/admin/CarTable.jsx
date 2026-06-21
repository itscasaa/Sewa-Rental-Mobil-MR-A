import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import { formatCurrency } from "../../utils/formatCurrency";

const statusStyles = {
  available: "bg-emerald-500/15 text-emerald-400",
  reserved: "bg-amber-500/15 text-amber-400",
  sold: "bg-rose-500/15 text-rose-400",
};

/**
 * Fade-in table of cars for the Manage Cars admin page.
 * @param {Array} cars
 * @param {Function} onDelete - (id) => void
 */
export default function CarTable({ cars = [], onDelete }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-card overflow-x-auto rounded-2xl"
    >
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-steel/60 text-platinum/50">
          <tr>
            <th className="px-6 py-4 font-medium">Vehicle</th>
            <th className="px-6 py-4 font-medium">Brand</th>
            <th className="px-6 py-4 font-medium">Price</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car.id} className="border-b border-steel/30 last:border-0">
              <td className="px-6 py-4 text-ivory">{car.name}</td>
              <td className="px-6 py-4 text-platinum/70">{car.brand}</td>
              <td className="px-6 py-4 text-gold">
                {formatCurrency(car.price)}
              </td>
              <td className="px-6 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs capitalize ${statusStyles[car.status]}`}
                >
                  {car.status}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-end gap-3">
                  <Link
                    to={`/admin/cars/edit/${car.id}`}
                    className="text-platinum/60 hover:text-gold"
                    aria-label={`Edit ${car.name}`}
                  >
                    <Pencil size={16} />
                  </Link>
                  <button
                    onClick={() => onDelete?.(car.id)}
                    className="text-platinum/60 hover:text-rose-400"
                    aria-label={`Delete ${car.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
