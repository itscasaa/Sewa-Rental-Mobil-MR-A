import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import CarGallery from "../components/cars/CarGallery";
import CarSpecs from "../components/cars/CarSpecs";
import Button from "../components/common/Button";
import { getCarBySlug } from "../services/carService";
import { formatCurrency } from "../utils/formatCurrency";
import { whatsappLink, DEALER_WHATSAPP_NUMBER } from "../utils/whatsappLink";

export default function CarDetail() {
  const { slug } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getCarBySlug(slug).then((result) => {
      if (mounted) {
        setCar(result);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-midnight text-platinum/60">
        Memuat detail kendaraan…
      </div>
    );
  }

  if (!car) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-midnight text-center">
        <p className="text-platinum/70">Armada tidak ditemukan.</p>
        <Link to="/cars" className="text-gold hover:underline">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const customWhatsAppMessage = `Halo Mr A Rent Car, saya ingin sewa mobil ${car.name}. Mohon informasi ketersediaan armada.`;
  const bookingLink = whatsappLink(DEALER_WHATSAPP_NUMBER, customWhatsAppMessage);

  return (
    <PageTransition>
      <section className="bg-midnight pb-24 pt-32">
        <div className="container-premium">
          <Link
            to="/cars"
            className="mb-8 inline-flex items-center gap-2 text-sm text-platinum hover:text-gold"
          >
            <ArrowLeft size={16} /> Kembali ke Katalog
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <CarGallery images={[car.mainImage, ...car.images]} alt={car.name} />

              <div className="mt-10">
                <p className="text-xs uppercase tracking-wider text-gold font-bold">
                  {car.brand}
                </p>
                <h1 className="mt-1 font-display text-4xl font-semibold text-ivory">
                  {car.name}
                </h1>
                <p className="mt-4 max-w-2xl leading-relaxed text-platinum">
                  {car.description}
                </p>

                <div className="mt-10">
                  <h3 className="font-display text-lg font-bold text-ivory mb-4">Spesifikasi Armada</h3>
                  <CarSpecs car={car} />
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="glass-card rounded-2xl p-8 border border-steel shadow-lg">
                <p className="text-xs uppercase tracking-wider text-platinum font-bold">
                  Harga Sewa (12 Jam)
                </p>
                <p className="mt-1 font-display text-4xl font-semibold text-gold">
                  {formatCurrency(car.price)}
                </p>
                
                <div className="mt-4 bg-charcoal border border-steel/50 rounded-xl p-4 space-y-2">
                  <p className="text-xs uppercase tracking-wider text-platinum font-bold">
                    Sudah Termasuk:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {car.includes.map((inc) => (
                      <span
                        key={inc}
                        className="bg-white border border-steel text-[10px] font-bold text-ivory px-2.5 py-1 rounded-md"
                      >
                        ✓ {inc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <a href={bookingLink} target="_blank" rel="noopener noreferrer">
                    <Button variant="primary" className="w-full justify-center">
                      Booking via WhatsApp
                    </Button>
                  </a>
                  <a href="tel:085710475890">
                    <Button variant="outline" className="w-full justify-center">
                      Hubungi Telepon
                    </Button>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
