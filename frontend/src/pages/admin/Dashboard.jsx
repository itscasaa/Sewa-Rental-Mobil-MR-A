import React from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import DashboardStats from "../../components/admin/DashboardStats";
import dummyCars from "../../data/dummyCars";

export default function Dashboard() {
  const stats = {
    totalCars: dummyCars.length,
    available: dummyCars.filter((c) => c.status === "available").length,
    pendingBookings: 7,
    totalRevenue: dummyCars.reduce((sum, c) => sum + c.price, 0),
  };

  return (
    <AdminLayout>
      <h1 className="font-display text-3xl font-semibold text-ivory">
        Dashboard
      </h1>
      <p className="mt-1 text-platinum/60">
        An overview of your showroom inventory and activity.
      </p>

      <div className="mt-8">
        <DashboardStats stats={stats} />
      </div>

      <div className="glass-card mt-10 rounded-2xl p-8">
        <h2 className="font-display text-xl font-semibold text-ivory">
          Recent Activity
        </h2>
        <p className="mt-2 text-sm text-platinum/60">
          Connect <code className="text-gold">/admin/get-dashboard-stats.php</code> to
          replace this placeholder with live booking and inventory activity.
        </p>
      </div>
    </AdminLayout>
  );
}
