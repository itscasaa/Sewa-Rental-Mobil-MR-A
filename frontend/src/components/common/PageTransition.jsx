import React from "react";
import { motion } from "framer-motion";
import { pageTransition } from "../../data/animationPresets";

/**
 * Wraps each page component to provide a smooth fade + y-axis
 * transition between routes. Use inside each page's top-level return,
 * or wrap <Outlet /> in a layout — see docs/FRAMER_MOTION_GUIDE.md.
 */
export default function PageTransition({ children }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >
      {children}
    </motion.div>
  );
}
