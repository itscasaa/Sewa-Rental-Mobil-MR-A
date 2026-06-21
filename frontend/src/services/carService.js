import api from "./api";
import dummyCars from "../data/dummyCars";

// NOTE: This service currently returns dummy data so the frontend is
// runnable without the backend. Each function shows the equivalent API
// call (commented) — uncomment once backend/api/cars.php is deployed.
// See docs/BACKEND_API_GUIDE.md for endpoint contracts.

const USE_DUMMY_DATA = true;

export async function getAllCars(filters = {}) {
  if (USE_DUMMY_DATA) {
    let result = [...dummyCars];
    if (filters.brand) {
      result = result.filter((c) => c.brand === filters.brand);
    }
    if (filters.featured) {
      result = result.filter((c) => c.isFeatured);
    }
    if (filters.minPrice) {
      result = result.filter((c) => c.price >= filters.minPrice);
    }
    if (filters.maxPrice) {
      result = result.filter((c) => c.price <= filters.maxPrice);
    }
    return result;
  }

  // const query = new URLSearchParams(filters).toString();
  // const { data } = await api.get(`/api/cars.php?${query}`);
  // return data;
}

export async function getCarBySlug(slug) {
  if (USE_DUMMY_DATA) {
    return dummyCars.find((c) => c.slug === slug) || null;
  }

  // const { data } = await api.get(`/api/car-detail.php?slug=${slug}`);
  // return data;
}

export async function getFeaturedCars() {
  return getAllCars({ featured: true });
}

export async function createCar(carPayload) {
  // const { data } = await api.post("/admin/create-car.php", carPayload);
  // return data;
  console.warn("createCar() is a stub. Connect to /admin/create-car.php");
  return { ...carPayload, id: Date.now() };
}

export async function updateCar(id, carPayload) {
  // const { data } = await api.post("/admin/update-car.php", { id, ...carPayload });
  // return data;
  console.warn("updateCar() is a stub. Connect to /admin/update-car.php");
  return { id, ...carPayload };
}

export async function deleteCar(id) {
  // const { data } = await api.post("/admin/delete-car.php", { id });
  // return data;
  console.warn("deleteCar() is a stub. Connect to /admin/delete-car.php");
  return { id };
}

export async function uploadCarImage(file, carId) {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("car_id", carId);
  // const { data } = await api.post("/api/upload-car-image.php", formData);
  // return data;
  console.warn(
    "uploadCarImage() is a stub. Connect to /api/upload-car-image.php"
  );
  return { url: URL.createObjectURL(file) };
}
