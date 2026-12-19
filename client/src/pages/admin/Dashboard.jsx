import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios.js";
import DashboardCards from "../../components/DashboardCards.jsx";
import MapView from "../../components/MapView.jsx";
import NotificationPanel from "../../components/NotificationPanel.jsx";

const MARKER_COLOR = {
  Resolved: "🟢", Closed: "⚪", "Verification Pending": "🟠",
};

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    api.get("/reports/analytics").then(({ data }) => setAnalytics(data));
    api.get("/complaints").then(({ data }) => setComplaints(data.complaints));
  }, []);

  if (!analytics) return <div className="max-w-7xl mx-auto px-6 py-10 text-gray-400">Loading...</div>;
  const { stats, byDepartment } = analytics;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Central Administration</h1>
          <p className="text-gray-500 text-sm">System-wide monitoring across all departments</p>
        </div>
        <div className="flex items-center gap-3">
          <NotificationPanel />
          <Link to="/admin/departments" className="btn-secondary text-sm">Departments</Link>
          <Link to="/admin/staff" className="btn-secondary text-sm">Manage Staff</Link>
          <Link to="/admin/analytics" className="btn-primary text-sm">Analytics</Link>
        </div>
      </div>

      <DashboardCards
        cards={[
          { label: "Total Complaints", value: stats.total },
          { label: "Pending", value: stats.pending, color: "#F5A623" },
          { label: "In Progress", value: stats.inProgress, color: "#3B82F6" },
          { label: "Resolved", value: stats.resolved, color: "#0B6E4F" },
          { label: "Overdue", value: stats.overdue, color: "#DC2626" },
          { label: "Avg Resolution (hrs)", value: stats.avgResolutionHours },
          { label: "Satisfaction", value: stats.citizenSatisfaction ?? "—" },
          { label: "Departments", value: byDepartment.length },
        ]}
      />

      <div className="grid md:grid-cols-3 gap-4 my-6">
        <div className="card md:col-span-1">
          <div className="font-semibold mb-3">Department Performance</div>
          <div className="space-y-2">
            {byDepartment.map((d) => (
              <div key={d.name} className="flex justify-between text-sm">
                <span>{d.name}</span>
                <span className="text-gray-500">{d.resolved}/{d.count} resolved</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card md:col-span-2 p-0 overflow-hidden">
          <MapView
            markers={complaints.map((c) => ({ lat: c.location.lat, lng: c.location.lng, label: `${c.complaintId} — ${c.status} (${c.priority})` }))}
            height={320}
          />
        </div>
      </div>
    </div>
  );
}
