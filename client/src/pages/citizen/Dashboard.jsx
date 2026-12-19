import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../../api/axios.js";
import { useAuth } from "../../context/AuthContext.jsx";
import DashboardCards from "../../components/DashboardCards.jsx";
import ComplaintTable from "../../components/ComplaintTable.jsx";
import NotificationPanel from "../../components/NotificationPanel.jsx";

export default function CitizenDashboard() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/complaints/mine").then(({ data }) => setComplaints(data.complaints)).finally(() => setLoading(false));
  }, []);

  const counts = {
    total: complaints.length,
    pending: complaints.filter((c) => ["Submitted", "Under Review"].includes(c.status)).length,
    inProgress: complaints.filter((c) => ["Assigned to Officer", "Worker Assigned", "Work in Progress", "Work Completed", "Verification Pending"].includes(c.status)).length,
    resolved: complaints.filter((c) => ["Resolved", "Closed"].includes(c.status)).length,
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
          <p className="text-gray-500 text-sm">Your civic complaint overview</p>
        </div>
        <div className="flex items-center gap-3">
          <NotificationPanel />
          <Link to="/citizen/report" className="btn-primary">{t("dashboard.report_new")}</Link>
        </div>
      </div>

      <DashboardCards
        cards={[
          { label: t("dashboard.total"), value: counts.total },
          { label: t("dashboard.pending"), value: counts.pending, color: "#F5A623" },
          { label: t("dashboard.in_progress"), value: counts.inProgress, color: "#0F9D6F" },
          { label: t("dashboard.resolved"), value: counts.resolved, color: "#0B6E4F" },
        ]}
      />

      <div className="mt-8">
        <h2 className="font-semibold text-lg mb-3">{t("dashboard.recent")}</h2>
        {loading ? <div className="text-gray-400">Loading...</div> : <ComplaintTable complaints={complaints} basePath="/citizen/complaints" />}
      </div>
    </div>
  );
}
