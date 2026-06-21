import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AdminLayout from "../../components/admin/AdminLayout";
import CarForm from "../../components/admin/CarForm";
import dummyCars from "../../data/dummyCars";

export default function EditCar() {
  const { id } = useParams();
  const [car, setCar] = useState(null);

  useEffect(() => {
    // In production this would call getCarById() against the API.
    const found = dummyCars.find((c) => String(c.id) === String(id));
    setCar(found || null);
  }, [id]);

  return (
    <AdminLayout>
      <h1 className="font-display text-3xl font-semibold text-ivory">
        Edit Car
      </h1>
      <p className="mt-1 text-platinum/60">
        Update the vehicle's details below.
      </p>

      <div className="mt-8">
        {car ? (
          <CarForm initialCar={car} />
        ) : (
          <p className="text-platinum/60">Vehicle not found.</p>
        )}
      </div>
    </AdminLayout>
  );
}
