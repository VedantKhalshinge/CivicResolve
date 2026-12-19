import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { ChevronLeftIcon, FileTextIcon, PlusIcon } from "../../components/Icons.jsx";

export default function OfficerReports() {
  const [reports, setReports] = useState([]);
  const load = () => api.get("/reports").then(({ data }) => setReports(data.reports));
  useEffect(() => {
    load();
  }, []);

  const generate = async () => {
    try {
      await api.post("/reports/generate");
      toast.success("Report generated and submitted to admin");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to generate report");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="card p-5 sm:p-6 mb-6">
        <Link
          to="/officer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-sage-600 hover:text-primary mb-2 transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Officer Dashboard
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900">
            Department Reports
          </h1>
          <button className="btn-primary text-sm" onClick={generate}>
            <PlusIcon className="w-4 h-4" />
            Generate New Report
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {reports.map((r) => (
          <div key={r._id} className="card p-6">
            <div className="flex justify-between flex-wrap gap-2 text-xs text-sage-500 mb-4 pb-3 border-b border-sage-200/60">
              <span className="tabular font-medium text-sage-700">
                {new Date(r.createdAt).toLocaleString()}
              </span>
              <span>by {r.submittedBy?.name}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-sm">
              {[
                { label: "Total", value: r.stats.total, color: "text-primary" },
                { label: "Resolved", value: r.stats.resolved, color: "text-primary-light" },
                { label: "Overdue", value: r.stats.overdue, color: "text-clay" },
                { label: "Avg. Time", value: `${r.stats.avgResolutionHours}h`, color: "text-sage-900" },
                {
                  label: "Satisfaction",
                  value: r.stats.citizenSatisfaction ?? "—",
                  color: "text-accent",
                },
              ].map((stat) => (
                <div key={stat.label} className="glass-subtle p-3">
                  <div className="text-[11px] font-medium text-sage-500">{stat.label}</div>
                  <div className={`font-display text-lg font-bold tabular mt-0.5 ${stat.color}`}>
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {reports.length === 0 && (
          <div className="card text-center py-14">
            <span className="w-12 h-12 mx-auto mb-3 rounded-full bg-sage-100 text-sage-500 flex items-center justify-center">
              <FileTextIcon className="w-5 h-5" />
            </span>
            <p className="text-sm text-sage-600">No reports generated yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
