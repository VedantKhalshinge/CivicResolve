import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios.js";
import { useAuth } from "../../context/AuthContext.jsx";
import DashboardCards from "../../components/DashboardCards.jsx";
import ComplaintTable from "../../components/ComplaintTable.jsx";
import MapView from "../../components/MapView.jsx";
import NotificationPanel from "../../components/NotificationPanel.jsx";

export default function OfficerDashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [view, setView] = useState("table");
  const [filters, setFilters] = useState({ status: "", priority: "", category: "", search: "" });

  const load = () => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
    api.get("/complaints", { params }).then(({ data }) => setComplaints(data.complaints));
  };
  useEffect(() => { load(); }, [filters]);

  const counts = {
    total: complaints.length,
    new: complaints.filter((c) => c.status === "Submitted").length,
    highPriority: complaints.filter((c) => ["High", "Critical"].includes(c.priority)).length,
    inProgress: complaints.filter((c) => ["Worker Assigned", "Work in Progress"].includes(c.status)).length,
    resolved: complaints.filter((c) => ["Resolved", "Closed"].includes(c.status)).length,
    overdue: complaints.filter((c) => c.deadline && new Date(c.deadline) < new Date() && !["Resolved", "Closed"].includes(c.status)).length,
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Officer Dashboard</h1>
          <p className="text-gray-500 text-sm">{user?.department?.name || "Department"} · {user?.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <NotificationPanel />
          <Link to="/officer/workers" className="btn-secondary text-sm">Worker Assignment</Link>
          <Link to="/officer/reports" className="btn-secondary text-sm">Reports</Link>
        </div>
      </div>

      <DashboardCards
        cards={[
          { label: "Total", value: counts.total },
          { label: "New", value: counts.new, color: "#3B82F6" },
          { label: "High Priority", value: counts.highPriority, color: "#DC2626" },
          { label: "In Progress", value: counts.inProgress, color: "#F5A623" },
          { label: "Resolved", value: counts.resolved, color: "#0B6E4F" },
          { label: "Overdue", value: counts.overdue, color: "#DC2626" },
        ]}
      />

      <div className="flex flex-wrap items-center gap-2 my-6">
        <input className="input max-w-xs" placeholder="Search ID / location / keyword" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <select className="input max-w-[160px]" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All statuses</option>
          {["Submitted", "Under Review", "Assigned to Officer", "Worker Assigned", "Work in Progress", "Work Completed", "Verification Pending", "Resolved", "Closed"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select className="input max-w-[140px]" value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>
          <option value="">All priorities</option>
          {["Low", "Medium", "High", "Critical"].map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <div className="ml-auto flex gap-2">
          <button onClick={() => setView("table")} className={`btn-secondary text-sm ${view === "table" && "bg-primary/10 border-primary"}`}>Table</button>
          <button onClick={() => setView("map")} className={`btn-secondary text-sm ${view === "map" && "bg-primary/10 border-primary"}`}>Map</button>
        </div>
      </div>

      {view === "table" ? (
        <ComplaintTable complaints={complaints} basePath="/officer/complaints" />
      ) : (
        <MapView markers={complaints.map((c) => ({ lat: c.location.lat, lng: c.location.lng, label: `${c.complaintId} — ${c.status}` }))} height={480} />
      )}
    </div>
  );
}
