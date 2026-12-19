import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios.js";
import DashboardCards from "../../components/DashboardCards.jsx";
import MapView from "../../components/MapView.jsx";
import NotificationPanel from "../../components/NotificationPanel.jsx";
import { BuildingIcon, UsersIcon, ChartIcon } from "../../components/Icons.jsx";

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    api.get("/reports/analytics").then(({ data }) => setAnalytics(data));
    api.get("/complaints").then(({ data }) => setComplaints(data.complaints));
  }, []);

  if (!analytics) {
    return (
      <div className="page-shell">
        <div className="card text-center py-16 text-sage-500 text-sm">Loading dashboard…</div>
      </div>
    );
  }
  const { stats, byDepartment } = analytics;

  return (
    <div className="page-shell">
      <div className="card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-eucalyptus-muted">
            Admin Console
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900 mt-0.5">
            Central Administration
          </h1>
          <p className="text-sage-600 text-sm mt-1">
            System-wide monitoring across all departments
          </p>
        </div>
        <div className="flex items-center flex-wrap gap-2.5">
          <NotificationPanel />
          <Link to="/admin/departments" className="btn-secondary text-sm px-4 py-2">
            <BuildingIcon className="w-4 h-4" />
            Departments
          </Link>
          <Link to="/admin/staff" className="btn-secondary text-sm px-4 py-2">
            <UsersIcon className="w-4 h-4" />
            Staff
          </Link>
          <Link to="/admin/analytics" className="btn-primary text-sm px-4 py-2">
            <ChartIcon className="w-4 h-4" />
            Analytics
          </Link>
        </div>
      </div>

      <DashboardCards
        cards={[
          { label: "Total Complaints", value: stats.total, color: "#234E34" },
          { label: "Pending", value: stats.pending, color: "#B87A3D" },
          { label: "In Progress", value: stats.inProgress, color: "#45727B" },
          { label: "Resolved", value: stats.resolved, color: "#3B7A4D" },
          { label: "Overdue", value: stats.overdue, color: "#A84A3E" },
          { label: "Avg Resolution (hrs)", value: stats.avgResolutionHours, color: "#5E8C62" },
          { label: "Satisfaction", value: stats.citizenSatisfaction ?? "—", color: "#B87A3D" },
          { label: "Departments", value: byDepartment.length, color: "#234E34" },
        ]}
      />

      <div className="grid lg:grid-cols-3 gap-5 mt-6">
        <div className="card lg:col-span-1">
          <div className="font-display font-semibold text-sage-900 mb-4">
            Department Performance
          </div>
          <div className="space-y-3">
            {byDepartment.map((d) => {
              const pct = d.count ? Math.round((d.resolved / d.count) * 100) : 0;
              return (
                <div key={d.name} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-sage-800">{d.name}</span>
                    <span className="text-sage-500 text-xs tabular">
                      {d.resolved}/{d.count} resolved
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-sage-200/70 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary-light transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card lg:col-span-2 p-3">
          <MapView
            markers={complaints.map((c) => ({
              lat: c.location.lat,
              lng: c.location.lng,
              label: `${c.complaintId} — ${c.status} (${c.priority})`,
            }))}
            height={360}
          />
        </div>
      </div>
    </div>
  );
}
