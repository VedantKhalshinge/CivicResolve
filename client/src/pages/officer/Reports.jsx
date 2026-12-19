import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios.js";

export default function OfficerReports() {
  const [reports, setReports] = useState([]);
  const load = () => api.get("/reports").then(({ data }) => setReports(data.reports));
  useEffect(() => { load(); }, []);

  const generate = async () => {
    try { await api.post("/reports/generate"); toast.success("Report generated and submitted to admin"); load(); }
    catch (err) { toast.error(err.response?.data?.message || "Failed to generate report"); }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Department Reports</h1>
        <button className="btn-primary" onClick={generate}>Generate New Report</button>
      </div>
      <div className="space-y-4">
        {reports.map((r) => (
          <div key={r._id} className="card">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>{new Date(r.createdAt).toLocaleString()}</span>
              <span>by {r.submittedBy?.name}</span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div><span className="text-gray-400">Total:</span> {r.stats.total}</div>
              <div><span className="text-gray-400">Resolved:</span> {r.stats.resolved}</div>
              <div><span className="text-gray-400">Overdue:</span> {r.stats.overdue}</div>
              <div><span className="text-gray-400">Avg Resolution:</span> {r.stats.avgResolutionHours}h</div>
              <div><span className="text-gray-400">Satisfaction:</span> {r.stats.citizenSatisfaction ?? "—"}</div>
            </div>
          </div>
        ))}
        {reports.length === 0 && <div className="text-gray-400">No reports yet.</div>}
      </div>
    </div>
  );
}
