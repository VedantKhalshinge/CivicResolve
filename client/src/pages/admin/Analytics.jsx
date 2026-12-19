import React, { useEffect, useState } from "react";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend } from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import api from "../../api/axios.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend);

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  useEffect(() => { api.get("/reports/analytics").then(({ data }) => setAnalytics(data)); }, []);
  if (!analytics) return <div className="max-w-6xl mx-auto px-6 py-10 text-gray-400">Loading...</div>;

  const { stats, byDepartment, trend } = analytics;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
      <h1 className="text-2xl font-bold">System Analytics</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <div className="font-semibold mb-3">Complaint Trend (daily)</div>
          <Line
            data={{
              labels: trend.map((t) => t._id),
              datasets: [{ label: "Complaints", data: trend.map((t) => t.count), borderColor: "#0B6E4F", backgroundColor: "#0B6E4F33", tension: 0.3 }],
            }}
          />
        </div>
        <div className="card">
          <div className="font-semibold mb-3">Category Distribution</div>
          <Doughnut
            data={{
              labels: stats.categoryDistribution.map((c) => c.category),
              datasets: [{ data: stats.categoryDistribution.map((c) => c.count), backgroundColor: ["#0B6E4F", "#0F9D6F", "#F5A623", "#3B82F6", "#DC2626", "#8B5CF6", "#6B7280"] }],
            }}
          />
        </div>
        <div className="card">
          <div className="font-semibold mb-3">Department-wise Volume</div>
          <Bar
            data={{
              labels: byDepartment.map((d) => d.name),
              datasets: [
                { label: "Total", data: byDepartment.map((d) => d.count), backgroundColor: "#0B6E4F" },
                { label: "Resolved", data: byDepartment.map((d) => d.resolved), backgroundColor: "#0F9D6F" },
              ],
            }}
          />
        </div>
        <div className="card">
          <div className="font-semibold mb-3">Priority Distribution</div>
          <Bar
            data={{
              labels: stats.priorityDistribution.map((p) => p.priority),
              datasets: [{ label: "Complaints", data: stats.priorityDistribution.map((p) => p.count), backgroundColor: "#F5A623" }],
            }}
          />
        </div>
      </div>
    </div>
  );
}
