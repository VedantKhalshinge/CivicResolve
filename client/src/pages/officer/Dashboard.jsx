import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios.js";
import { useAuth } from "../../context/AuthContext.jsx";
import DashboardCards from "../../components/DashboardCards.jsx";
import ComplaintTable from "../../components/ComplaintTable.jsx";
import MapView from "../../components/MapView.jsx";
import NotificationPanel from "../../components/NotificationPanel.jsx";
import { TableIcon, MapIcon, UsersIcon, FileTextIcon } from "../../components/Icons.jsx";

export default function OfficerDashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [view, setView] = useState("table");
  const [filters, setFilters] = useState({ status: "", priority: "", category: "", search: "" });

  const load = () => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
    api.get("/complaints", { params }).then(({ data }) => setComplaints(data.complaints));
  };
  useEffect(() => {
    load();
  }, [filters]);

  const counts = {
    total: complaints.length,
    new: complaints.filter((c) => c.status === "Submitted").length,
    highPriority: complaints.filter((c) => ["High", "Critical"].includes(c.priority)).length,
    inProgress: complaints.filter((c) => ["Worker Assigned", "Work in Progress"].includes(c.status))
      .length,
    resolved: complaints.filter((c) => ["Resolved", "Closed"].includes(c.status)).length,
    overdue: complaints.filter(
      (c) =>
        c.deadline && new Date(c.deadline) < new Date() && !["Resolved", "Closed"].includes(c.status)
    ).length,
  };

  return (
    <div className="page-shell">
      <div className="card relative z-30 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-eucalyptus-muted">
            Officer Portal
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900 mt-0.5">
            Officer Dashboard
          </h1>
          <p className="text-sage-600 text-sm mt-1">
            {user?.department?.name || "Department"} · {user?.name}
          </p>
        </div>
        <div className="flex items-center flex-wrap gap-2.5">
          <NotificationPanel />
          <Link to="/officer/workers" className="btn-secondary text-sm px-4 py-2">
            <UsersIcon className="w-4 h-4" />
            Workers
          </Link>
          <Link to="/officer/reports" className="btn-secondary text-sm px-4 py-2">
            <FileTextIcon className="w-4 h-4" />
            Reports
          </Link>
        </div>
      </div>

      <DashboardCards
        cards={[
          { label: "Total", value: counts.total, color: "#234E34" },
          { label: "New", value: counts.new, color: "#45727B" },
          { label: "High Priority", value: counts.highPriority, color: "#A84A3E" },
          { label: "In Progress", value: counts.inProgress, color: "#B87A3D" },
          { label: "Resolved", value: counts.resolved, color: "#3B7A4D" },
          { label: "Overdue", value: counts.overdue, color: "#A84A3E" },
        ]}
      />

      <div className="card p-4 my-6 flex flex-wrap items-center gap-3">
        <input
          className="input sm:max-w-xs"
          placeholder="Search ID / location / keyword"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select
          className="input sm:max-w-[180px]"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All statuses</option>
          {[
            "Submitted",
            "Under Review",
            "Assigned to Officer",
            "Worker Assigned",
            "Work in Progress",
            "Work Completed",
            "Verification Pending",
            "Resolved",
            "Closed",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          className="input sm:max-w-[150px]"
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
        >
          <option value="">All priorities</option>
          {["Low", "Medium", "High", "Critical"].map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        {/* Segmented toggle */}
        <div className="sm:ml-auto inline-flex p-1 rounded-full bg-sage-100/90 border border-sage-200/70">
          <button
            type="button"
            onClick={() => setView("table")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              view === "table"
                ? "bg-white text-primary shadow-sm"
                : "text-sage-600 hover:text-sage-900"
            }`}
          >
            <TableIcon className="w-3.5 h-3.5" />
            Table
          </button>
          <button
            type="button"
            onClick={() => setView("map")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              view === "map"
                ? "bg-white text-primary shadow-sm"
                : "text-sage-600 hover:text-sage-900"
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            Map
          </button>
        </div>
      </div>

      {view === "table" ? (
        <ComplaintTable complaints={complaints} basePath="/officer/complaints" />
      ) : (
        <div className="card p-3">
          <MapView
            markers={complaints.map((c) => ({
              lat: c.location.lat,
              lng: c.location.lng,
              label: `${c.complaintId} — ${c.status}`,
            }))}
            height={480}
          />
        </div>
      )}
    </div>
  );
}
