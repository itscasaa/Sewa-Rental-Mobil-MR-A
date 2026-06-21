import React, { useState } from "react";
import PageTransition from "../components/common/PageTransition";
import SectionTitle from "../components/common/SectionTitle";
import Button from "../components/common/Button";
import ScrollReveal from "../components/effects/ScrollReveal";
import dummyCars from "../data/dummyCars";
import { submitTestDriveRequest } from "../services/bookingService";

const initialForm = {
  carId: "",
  customerName: "",
  phone: "",
  email: "",
  preferredDate: "",
  preferredTime: "",
  message: "",
};

export default function TestDrive() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    try {
      await submitTestDriveRequest(form);
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  }

  return (
    <PageTransition>
      <section className="bg-midnight pb-24 pt-36">
        <div className="container-premium mx-auto max-w-2xl">
          <SectionTitle
            eyebrow="Test Drive"
            title="Book Your Private Test Drive"
            description="Select a vehicle and preferred time — our team will confirm your appointment within 24 hours."
            align="center"
            className="mx-auto"
          />

          <ScrollReveal className="glass-card mt-12 rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-platinum/70">Vehicle</label>
                <select
                  name="carId"
                  value={form.carId}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-steel bg-graphite px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                >
                  <option value="">Select a vehicle</option>
                  {dummyCars.map((car) => (
                    <option key={car.id} value={car.id}>
                      {car.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input name="customerName" label="Full Name" value={form.customerName} onChange={handleChange} required />
                <Input name="phone" label="Phone" value={form.phone} onChange={handleChange} required />
              </div>

              <Input name="email" label="Email" type="email" value={form.email} onChange={handleChange} required />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input name="preferredDate" label="Preferred Date" type="date" value={form.preferredDate} onChange={handleChange} required />
                <Input name="preferredTime" label="Preferred Time" type="time" value={form.preferredTime} onChange={handleChange} required />
              </div>

              <div>
                <label className="mb-2 block text-sm text-platinum/70">Message (optional)</label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-steel bg-graphite px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <Button type="submit" variant="primary" className="w-full" disabled={status === "submitting"}>
                {status === "submitting" ? "Submitting…" : "Request Test Drive"}
              </Button>

              {status === "success" && (
                <p className="text-sm text-emerald-400">
                  Request received! We'll confirm your appointment shortly.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-rose-400">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}

function Input({ name, label, type = "text", value, onChange, required }) {
  return (
    <div>
      <label className="mb-2 block text-sm text-platinum/70">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-lg border border-steel bg-graphite px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
      />
    </div>
  );
}
