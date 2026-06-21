import React, { useState } from "react";
import PageTransition from "../components/common/PageTransition";
import SectionTitle from "../components/common/SectionTitle";
import CarFilter from "../components/cars/CarFilter";
import CarGrid from "../components/cars/CarGrid";
import { useCars } from "../hooks/useCars";

export default function Cars() {
  const [filters, setFilters] = useState({});
  const { cars, loading, error } = useCars(filters);

  return (
    <PageTransition>
      <section className="bg-midnight pb-24 pt-36">
        <div className="container-premium">
          <SectionTitle
            eyebrow="Daftar Armada"
            title="Pilihan Mobil Premium Kami"
            description="Setiap armada Mr A Rent Car bersih, wangi, terawat, dan siap memberikan kenyamanan berkendara VIP untuk Anda."
          />

          <div className="mt-10">
            <CarFilter filters={filters} onChange={setFilters} />
          </div>

          <div className="mt-10">
            {loading && <p className="text-platinum/60">Memuat armada kendaraan…</p>}
            {error && <p className="text-rose-400">{error}</p>}
            {!loading && !error && <CarGrid cars={cars} />}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
