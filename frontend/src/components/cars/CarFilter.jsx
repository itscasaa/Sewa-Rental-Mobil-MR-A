import React from "react";
import { SlidersHorizontal } from "lucide-react";
import brands from "../../data/brands";

/**
 * Controlled filter bar for the Cars listing page.
 *
 * @param {Object} filters - current filter state { brand, minPrice, maxPrice }
 * @param {Function} onChange - (nextFilters) => void
 */
export default function CarFilter({ filters, onChange }) {
  function update(key, value) {
    onChange({ ...filters, [key]: value || undefined });
  }

  return (
    <div className="glass-card flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-platinum/70">
        <SlidersHorizontal size={18} className="text-gold" />
        <span className="text-sm font-medium">Filter Armada</span>
      </div>

      <div className="flex flex-1 flex-wrap gap-4">
        <select
          value={filters.brand || ""}
          onChange={(e) => update("brand", e.target.value)}
          className="rounded-lg border border-steel bg-graphite px-4 py-2 text-sm text-ivory focus:border-gold"
        >
          <option value="">Semua Brand</option>
          {brands.map((b) => (
            <option key={b.id} value={b.name}>
              {b.name}
            </option>
          ))}
        </select>

        <select
          value={filters.maxPrice || ""}
          onChange={(e) =>
            update("maxPrice", e.target.value ? Number(e.target.value) : "")
          }
          className="rounded-lg border border-steel bg-graphite px-4 py-2 text-sm text-ivory focus:border-gold"
        >
          <option value="">Semua Harga</option>
          <option value="4000000">Di bawah Rp 4.000.000</option>
          <option value="6000000">Di bawah Rp 6.000.000</option>
          <option value="8000000">Di bawah Rp 8.000.000</option>
          <option value="13000000">Di bawah Rp 13.000.000</option>
        </select>

        <button
          onClick={() => onChange({})}
          className="rounded-lg border border-steel px-4 py-2 text-sm text-platinum/70 transition-colors hover:border-gold hover:text-gold"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
