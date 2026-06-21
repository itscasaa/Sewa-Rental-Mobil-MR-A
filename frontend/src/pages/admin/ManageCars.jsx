import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import CarTable from "../../components/admin/CarTable";
import Button from "../../components/common/Button";
import { useCars } from "../../hooks/useCars";
import { deleteCar } from "../../services/carService";

export default function ManageCars() {
  const { cars: initialCars, loading } = useCars();
  const [cars, setCars] = useState([]);

  // Sync hook result into local state so deletions can update the UI
  // optimistically without re-fetching.
  React.useEffect(() => {
    setCars(initialCars);
  }, [initialCars]);

  async function handleDelete(id) {
    if (!window.confirm("Delete this vehicle? This cannot be undone.")) return;
    await deleteCar(id);
    setCars((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ivory">
            Manage Cars
          </h1>
          <p className="mt-1 text-platinum/60">
            {cars.length} vehicles in inventory
          </p>
        </div>
        <Link to="/admin/cars/add">
          <Button variant="primary" className="gap-2">
            <PlusCircle size={16} /> Add Car
          </Button>
        </Link>
      </div>

      <div className="mt-8">
        {loading ? (
          <p className="text-platinum/60">Loading inventory…</p>
        ) : (
          <CarTable cars={cars} onDelete={handleDelete} />
        )}
      </div>
    </AdminLayout>
  );
}
