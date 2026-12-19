import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios.js";
import DashboardCards from "../../components/DashboardCards.jsx";
import ComplaintTable from "../../components/ComplaintTable.jsx";
import MapView from "../../components/MapView.jsx";
import NotificationPanel from "../../components/NotificationPanel.jsx";
import { BuildingIcon, UsersIcon, ChartIcon } from "../../components/Icons.jsx";

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/reports/analytics").then(({ data }) => setAnalytics(data));
    api.get("/departments").then(({ data }) => setDepartments(data.departments));
  }, []);

  useEffect(() => {
    const params = {};
    if (selectedDepartment) params.department = selectedDepartment;
    if (statusFilter) params.status = statusFilter;
    if (search.trim()) params.search = search.trim();
    api.get("/complaints", { params }).then(({ data }) => setComplaints(data.complaints));
  }, [selectedDepartment, statusFilter, search]);

  if (!analytics) {
    return (
      <div className="page-shell">
        <div className="card text-center py-16 text-sage-500 text-sm">Loading dashboard…</div>
      </div>
    );
  }
  const { stats, byDepartment } = analytics;
  const activeDept = departments.find((d) => d._id === selectedDepartment);

  return (
    <div className="page-shell">
      <div className="card relative z-30 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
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
          <div className="flex items-center justify-between mb-4">
            <div className="font-display font-semibold text-sage-900">
              Department Performance
            </div>
            {selectedDepartment && (
              <button
                type="button"
                onClick={() => setSelectedDepartment("")}
                className="text-xs font-medium text-primary hover:underline"
              >
                Show all
              </button>
            )}
          </div>
          <div className="space-y-2.5">
            {byDepartment.map((d) => {
              const deptRecord = departments.find((dept) => dept.name === d.name);
              const isSelected = deptRecord && deptRecord._id === selectedDepartment;
              const pct = d.count ? Math.round((d.resolved / d.count) * 100) : 0;
              return (
                <button
                  key={d.name}
                  type="button"
                  onClick={() =>
                    deptRecord &&
                    setSelectedDepartment(isSelected ? "" : deptRecord._id)
                  }
                  className={`w-full text-left p-2.5 rounded-2xl border transition-all space-y-1.5 ${
                    isSelected
                      ? "bg-primary/10 border-primary/35 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-white/60 hover:border-sage-200/70"
                  }`}
                >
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
                </button>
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

      {/* Department Complaint Box */}
      <div className="mt-6 space-y-4">
        <div className="card p-5 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-display font-bold text-lg text-sage-900">
                {activeDept ? `${activeDept.name} Complaints` : "Department Complaint Box"}
              </h2>
              <p className="text-xs text-sage-600 mt-0.5">
                Select a department above or below to view and manage its complaints.
              </p>
            </div>
            <span className="inline-flex self-start sm:self-auto items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary tabular">
              {complaints.length} {complaints.length === 1 ? "complaint" : "complaints"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              className="input sm:max-w-[220px]"
              aria-label="Filter by department"
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              <option value="">All Departments</option>
              {departments.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.name}
                </option>
              ))}
            </select>
            <select
              className="input sm:max-w-[185px]"
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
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
                "Reopened",
                "Resolved",
                "Closed",
              ].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <input
              className="input sm:max-w-xs"
              placeholder="Search ID / location / keyword"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <ComplaintTable complaints={complaints} basePath="/admin/complaints" />
      </div>
    </div>
  );
}
