import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import SmoothScroll from "./components/effects/SmoothScroll";
import TopBar from "./components/common/TopBar";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import FloatingWhatsApp from "./components/common/FloatingWhatsApp";

import Home from "./pages/Home";
import Cars from "./pages/Cars";
import CarDetail from "./pages/CarDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import TestDrive from "./pages/TestDrive";

import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import ManageCars from "./pages/admin/ManageCars";
import AddCar from "./pages/admin/AddCar";
import EditCar from "./pages/admin/EditCar";

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <SmoothScroll>
      {!isAdminRoute && (
        <>
          <TopBar />
          <Navbar />
        </>
      )}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public site */}
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/cars/:slug" element={<CarDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/test-drive" element={<TestDrive />} />

          {/* Admin */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/cars" element={<ManageCars />} />
          <Route path="/admin/cars/add" element={<AddCar />} />
          <Route path="/admin/cars/edit/:id" element={<EditCar />} />

          {/* 404 fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>

      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <FloatingWhatsApp />}
    </SmoothScroll>
  );
}

function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-3 bg-white text-center text-ivory">
      <p className="font-display text-5xl font-semibold text-gold">404</p>
      <p className="text-platinum font-medium">Halaman tidak ditemukan.</p>
    </div>
  );
}
