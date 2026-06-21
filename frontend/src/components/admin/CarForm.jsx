import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCar, updateCar } from "../../services/carService";
import brands from "../../data/brands";
import Button from "../common/Button";

const EMPTY_CAR = {
  brand: "",
  name: "",
  model: "",
  year: new Date().getFullYear(),
  price: "",
  mileage: "",
  transmission: "Automatic",
  fuelType: "Petrol",
  engineCapacity: "",
  color: "",
  seatCapacity: 5,
  description: "",
  status: "available",
  isFeatured: false,
};

/**
 * Shared form for Add Car and Edit Car pages.
 * @param {Object} initialCar - existing car data (Edit mode) or undefined (Add mode)
 */
export default function CarForm({ initialCar }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialCar || EMPTY_CAR);
  const [submitting, setSubmitting] = useState(false);
  const isEditMode = Boolean(initialCar?.id);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isEditMode) {
        await updateCar(form.id, form);
      } else {
        await createCar(form);
      }
      navigate("/admin/cars");
    } catch (error) {
      console.error("Failed to save car:", error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card max-w-3xl rounded-2xl p-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Brand">
          <select
            name="brand"
            value={form.brand}
            onChange={handleChange}
            required
            className="input"
          >
            <option value="">Select brand</option>
            {brands.map((b) => (
              <option key={b.id} value={b.name}>
                {b.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Car Name">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="input"
            placeholder="e.g. Mercedes-Benz S-Class"
          />
        </Field>

        <Field label="Model">
          <input
            name="model"
            value={form.model}
            onChange={handleChange}
            className="input"
          />
        </Field>

        <Field label="Year">
          <input
            type="number"
            name="year"
            value={form.year}
            onChange={handleChange}
            className="input"
          />
        </Field>

        <Field label="Price (USD)">
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            required
            className="input"
          />
        </Field>

        <Field label="Mileage">
          <input
            type="number"
            name="mileage"
            value={form.mileage}
            onChange={handleChange}
            className="input"
          />
        </Field>

        <Field label="Transmission">
          <select
            name="transmission"
            value={form.transmission}
            onChange={handleChange}
            className="input"
          >
            <option>Automatic</option>
            <option>Manual</option>
            <option>Automatic (PDK)</option>
          </select>
        </Field>

        <Field label="Fuel Type">
          <select
            name="fuelType"
            value={form.fuelType}
            onChange={handleChange}
            className="input"
          >
            <option>Petrol</option>
            <option>Diesel</option>
            <option>Electric</option>
            <option>Hybrid</option>
          </select>
        </Field>

        <Field label="Engine Capacity">
          <input
            name="engineCapacity"
            value={form.engineCapacity}
            onChange={handleChange}
            className="input"
          />
        </Field>

        <Field label="Color">
          <input
            name="color"
            value={form.color}
            onChange={handleChange}
            className="input"
          />
        </Field>

        <Field label="Seat Capacity">
          <input
            type="number"
            name="seatCapacity"
            value={form.seatCapacity}
            onChange={handleChange}
            className="input"
          />
        </Field>

        <Field label="Status">
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="input"
          >
            <option value="available">Available</option>
            <option value="reserved">Reserved</option>
            <option value="sold">Sold</option>
          </select>
        </Field>
      </div>

      <div className="mt-6">
        <Field label="Description">
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            className="input"
          />
        </Field>
      </div>

      <label className="mt-6 flex items-center gap-2 text-sm text-platinum/80">
        <input
          type="checkbox"
          name="isFeatured"
          checked={form.isFeatured}
          onChange={handleChange}
          className="accent-gold"
        />
        Feature this car on the homepage
      </label>

      <div className="mt-8 flex gap-4">
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Saving…" : isEditMode ? "Save Changes" : "Add Car"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/admin/cars")}
        >
          Cancel
        </Button>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: var(--color-graphite);
          border: 1px solid var(--color-steel);
          border-radius: 0.5rem;
          padding: 0.6rem 0.9rem;
          color: var(--color-ivory);
          font-size: 0.9rem;
        }
        .input:focus {
          border-color: var(--color-gold);
          outline: none;
        }
      `}</style>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm text-platinum/70">{label}</label>
      {children}
    </div>
  );
}
