import React from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import CarForm from "../../components/admin/CarForm";

export default function AddCar() {
  return (
    <AdminLayout>
      <h1 className="font-display text-3xl font-semibold text-ivory">
        Add New Car
      </h1>
      <p className="mt-1 text-platinum/60">
        Fill in the details below to add a vehicle to the showroom.
      </p>

      <div className="mt-8">
        <CarForm />
      </div>
    </AdminLayout>
  );
}
