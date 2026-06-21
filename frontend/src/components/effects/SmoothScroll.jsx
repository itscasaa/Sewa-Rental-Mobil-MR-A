import React, { createContext, useContext } from "react";
import { useLenis } from "../../hooks/useLenis";

const LenisContext = createContext(null);

/**
 * Wraps the app (or a route) to enable Lenis smooth scrolling.
 * Place once near the root — see src/App.jsx.
 */
export default function SmoothScroll({ children }) {
  const lenisRef = useLenis();

  return (
    <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>
  );
}

/** Access the active Lenis instance from any descendant component. */
export function useLenisInstance() {
  return useContext(LenisContext);
}
