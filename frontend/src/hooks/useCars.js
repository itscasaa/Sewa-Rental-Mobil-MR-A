import { useEffect, useState } from "react";
import { getAllCars } from "../services/carService";

/**
 * Loads cars from carService with optional filters, exposing
 * loading/error state for UI consumption.
 *
 * @param {Object} filters - e.g. { brand, featured, minPrice, maxPrice }
 */
export function useCars(filters = {}) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getAllCars(filters)
      .then((result) => {
        if (isMounted) setCars(result || []);
      })
      .catch((err) => {
        if (isMounted) setError(err.message || "Failed to load cars");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(filters)]);

  return { cars, loading, error };
}
