import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../../data/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topBarHeight, setTopBarHeight] = useState(38);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }
    function handleResize() {
      setTopBarHeight(window.innerWidth < 768 ? 68 : 38);
    }
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleNavClick = (e, path) => {
    if (path.startsWith("/#")) {
      const targetId = path.substring(2);
      const element = document.getElementById(targetId);
      if (element) {
        e.preventDefault();
        setMobileOpen(false);
        // If we are on a different page, navigate to Home first
        if (location.pathname !== "/") {
          navigate("/");
          setTimeout(() => {
            const el = document.getElementById(targetId);
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }, 150);
        } else {
          element.scrollIntoView({ behavior: "smooth" });
        }
        window.history.pushState(null, "", path);
      }
    } else {
      e.preventDefault();
      setMobileOpen(false);
      navigate(path);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-steel/50 py-2"
          : "bg-white/90 border-b border-steel/20 py-4"
      }`}
      style={{ top: scrolled ? "0px" : `${topBarHeight}px` }}
    >
      <nav className="max-w-[1200px] mx-auto flex items-center justify-between px-4 md:px-8">
        
        {/* Left: Mr A Rent Car Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="/images/cars/mra-rent-car-logo.png"
            alt="Mr A Rent Car Logo"
            className="h-12 md:h-16 w-auto object-contain"
          />
        </Link>

        {/* Center: Desktop nav links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className={`text-[13px] font-bold tracking-wide transition-colors duration-200 cursor-pointer flex items-center gap-1 ${
                  (location.pathname === "/" && location.hash === link.path.substring(1)) ||
                  (location.pathname === link.path)
                    ? "text-[#C99700]"
                    : "text-ivory/80 hover:text-[#C99700]"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions: Golden Language button + Search Icon */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={(e) => e.preventDefault()}
            className="rounded-full bg-[#A1823B] hover:bg-[#8d7132] px-6 py-2 text-xs font-bold text-white transition-all duration-300 shadow-sm"
          >
            Language
          </button>
          
          <button aria-label="Search" className="text-ivory hover:text-[#C99700] transition-colors">
            <Search size={18} />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          aria-label="Toggle navigation menu"
          className="text-ivory lg:hidden focus:outline-none"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-white border-t border-steel/50 lg:hidden shadow-lg"
          >
            <ul className="flex flex-col gap-1 py-4 px-6">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className="block py-3 text-sm font-bold text-ivory/80 hover:text-[#C99700] border-b border-steel/30 last:border-b-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4 flex items-center justify-between">
                <button
                  onClick={(e) => e.preventDefault()}
                  className="rounded-full bg-[#A1823B] px-6 py-2.5 text-xs font-bold text-white transition-all"
                >
                  Language
                </button>
                <button aria-label="Search" className="text-ivory p-2">
                  <Search size={18} />
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
