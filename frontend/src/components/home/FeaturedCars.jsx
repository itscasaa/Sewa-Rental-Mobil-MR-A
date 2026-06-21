import React from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";
import CarGrid from "../cars/CarGrid";
import { useCars } from "../../hooks/useCars";

export default function FeaturedCars() {
  const { cars, loading } = useCars({ featured: true });

  return (
    <section className="bg-midnight py-24">
      <div className="container-premium">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="Our Collection"
            title="Featured Vehicles"
            description="A handpicked selection of the most sought-after automobiles currently available in our showroom."
          />
          <Link to="/cars" className="hidden sm:block">
            <Button variant="outline">View All Cars</Button>
          </Link>
        </div>

        <div className="mt-12">
          {loading ? (
            <p className="text-platinum/60">Loading featured vehicles…</p>
          ) : (
            <CarGrid cars={cars} />
          )}
        </div>

        <Link to="/cars" className="mt-8 block sm:hidden">
          <Button variant="outline" className="w-full">
            View All Cars
          </Button>
        </Link>
      </div>
    </section>
  );
}
