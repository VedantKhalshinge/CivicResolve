import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../../api/axios.js";
import { useAuth } from "../../context/AuthContext.jsx";
import DashboardCards from "../../components/DashboardCards.jsx";
import ComplaintTable from "../../components/ComplaintTable.jsx";
import NotificationPanel from "../../components/NotificationPanel.jsx";
import { PlusIcon } from "../../components/Icons.jsx";

export default function CitizenDashboard() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/complaints/mine")
      .then(({ data }) => setComplaints(data.complaints))
      .finally(() => setLoading(false));
  }, []);

  const counts = {
    total: complaints.length,
    pending: complaints.filter((c) => ["Submitted", "Under Review"].includes(c.status)).length,
    inProgress: complaints.filter((c) =>
      [
        "Assigned to Officer",
        "Worker Assigned",
        "Work in Progress",
        "Work Completed",
        "Verification Pending",
      ].includes(c.status)
    ).length,
    resolved: complaints.filter((c) => ["Resolved", "Closed"].includes(c.status)).length,
  };

  return (
    <div className="page-shell">
      <div className="card relative z-30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-eucalyptus-muted">
            Citizen Portal
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900 mt-0.5">
            Welcome, {user?.name}
          </h1>
          <p className="text-sage-600 text-sm mt-1">Your civic complaint overview</p>
        </div>
        <div className="flex items-center gap-3">
          <NotificationPanel />
          <Link to="/citizen/report" className="btn-primary text-sm">
            <PlusIcon className="w-4 h-4" />
            {t("dashboard.report_new")}
          </Link>
        </div>
      </div>

      <DashboardCards
        cards={[
          { label: t("dashboard.total"), value: counts.total, color: "#234E34" },
          { label: t("dashboard.pending"), value: counts.pending, color: "#B87A3D" },
          { label: t("dashboard.in_progress"), value: counts.inProgress, color: "#45727B" },
          { label: t("dashboard.resolved"), value: counts.resolved, color: "#3B7A4D" },
        ]}
      />

      <div className="mt-8">
        <div className="inline-block card px-5 py-2.5 mb-3.5">
          <h2 className="font-display font-bold text-lg text-sage-900">
            {t("dashboard.recent")}
          </h2>
        </div>
        {loading ? (
          <div className="card text-center py-12 text-sage-500 text-sm">Loading reports…</div>
        ) : (
          <ComplaintTable complaints={complaints} basePath="/citizen/complaints" />
        )}
      </div>
    </div>
  );
}
