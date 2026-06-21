import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Car,
  PlusCircle,
  LogOut,
  Gauge,
} from "lucide-react";
import { logout } from "../../services/authService";

const links = [
  { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Manage Cars", path: "/admin/cars", icon: Car },
  { label: "Add Car", path: "/admin/cars/add", icon: PlusCircle },
];

export default function Sidebar() {
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/admin/login");
  }

  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex w-64 flex-shrink-0 flex-col border-r border-steel/60 bg-charcoal p-6"
    >
      <div className="mb-10 flex items-center gap-2 text-ivory">
        <Gauge className="h-6 w-6 text-gold" />
        <span className="font-display text-lg font-semibold">
          Admin Panel
        </span>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-colors ${
                isActive
                  ? "bg-gold/10 text-gold"
                  : "text-platinum/70 hover:bg-graphite hover:text-ivory"
              }`
            }
          >
            <link.icon size={18} />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-platinum/70 transition-colors hover:bg-graphite hover:text-rose-400"
      >
        <LogOut size={18} />
        Log Out
      </button>
    </motion.aside>
  );
}
