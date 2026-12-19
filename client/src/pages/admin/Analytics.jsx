import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import api from "../../api/axios.js";
import { ChevronLeftIcon } from "../../components/Icons.jsx";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

const BOTANICAL_PALETTE = [
  "#234E34",
  "#3B7A4D",
  "#5E8C62",
  "#8FAF8A",
  "#B87A3D",
  "#45727B",
  "#A84A3E",
];

const BASE_SCALES = {
  x: {
    grid: { display: false },
    ticks: { color: "#324C31", font: { family: '"Times New Roman", Times, serif', size: 12 } },
  },
  y: {
    grid: { color: "rgba(94, 140, 98, 0.22)" },
    ticks: { color: "#324C31", font: { family: '"Times New Roman", Times, serif', size: 12 } },
    border: { display: false },
  },
};

const BASE_PLUGINS = {
  legend: {
    labels: {
      color: "#243723",
      usePointStyle: true,
      pointStyle: "circle",
      padding: 16,
      font: { family: '"Times New Roman", Times, serif', size: 13 },
    },
  },
  tooltip: {
    backgroundColor: "rgba(24, 55, 36, 0.94)",
    titleColor: "#F2F7F1",
    bodyColor: "#E1ECE0",
    titleFont: { family: '"Times New Roman", Times, serif', size: 13 },
    bodyFont: { family: '"Times New Roman", Times, serif', size: 12 },
    padding: 10,
    cornerRadius: 10,
    displayColors: true,
  },
};

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  useEffect(() => {
    api.get("/reports/analytics").then(({ data }) => setAnalytics(data));
  }, []);

  if (!analytics) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="card text-center py-16 text-sage-500 text-sm">Loading analytics…</div>
      </div>
    );
  }

  const { stats, byDepartment, trend } = analytics;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="card p-5 sm:p-6">
        <Link
          to="/admin"
          className="inline-flex items-center gap-1 text-xs font-semibold text-sage-600 hover:text-primary mb-2 transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Admin Console
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900">
          System Analytics
        </h1>
        <p className="text-sage-600 text-sm mt-1">
          Trends, category breakdown, and department resolution throughput
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <div className="font-display font-semibold text-sage-900 mb-4">
            Complaint Trend (daily)
          </div>
          <Line
            data={{
              labels: trend.map((t) => t._id),
              datasets: [
                {
                  label: "Complaints",
                  data: trend.map((t) => t.count),
                  borderColor: "#234E34",
                  backgroundColor: "rgba(59, 122, 77, 0.16)",
                  pointBackgroundColor: "#234E34",
                  pointBorderColor: "#ffffff",
                  pointBorderWidth: 2,
                  pointRadius: 4,
                  fill: true,
                  tension: 0.36,
                },
              ],
            }}
            options={{ responsive: true, plugins: BASE_PLUGINS, scales: BASE_SCALES }}
          />
        </div>

        <div className="card">
          <div className="font-display font-semibold text-sage-900 mb-4">
            Category Distribution
          </div>
          <div className="max-w-[300px] mx-auto">
            <Doughnut
              data={{
                labels: stats.categoryDistribution.map((c) => c.category),
                datasets: [
                  {
                    data: stats.categoryDistribution.map((c) => c.count),
                    backgroundColor: BOTANICAL_PALETTE,
                    borderColor: "rgba(255, 255, 255, 0.85)",
                    borderWidth: 2,
                  },
                ],
              }}
              options={{
                responsive: true,
                cutout: "62%",
                plugins: {
                  ...BASE_PLUGINS,
                  legend: { ...BASE_PLUGINS.legend, position: "bottom" },
                },
              }}
            />
          </div>
        </div>

        <div className="card">
          <div className="font-display font-semibold text-sage-900 mb-4">
            Department-wise Volume
          </div>
          <Bar
            data={{
              labels: byDepartment.map((d) => d.name),
              datasets: [
                {
                  label: "Total",
                  data: byDepartment.map((d) => d.count),
                  backgroundColor: "#234E34",
                  borderRadius: 8,
                },
                {
                  label: "Resolved",
                  data: byDepartment.map((d) => d.resolved),
                  backgroundColor: "#8FAF8A",
                  borderRadius: 8,
                },
              ],
            }}
            options={{ responsive: true, plugins: BASE_PLUGINS, scales: BASE_SCALES }}
          />
        </div>

        <div className="card">
          <div className="font-display font-semibold text-sage-900 mb-4">
            Priority Distribution
          </div>
          <Bar
            data={{
              labels: stats.priorityDistribution.map((p) => p.priority),
              datasets: [
                {
                  label: "Complaints",
                  data: stats.priorityDistribution.map((p) => p.count),
                  backgroundColor: "#B87A3D",
                  borderRadius: 8,
                },
              ],
            }}
            options={{ responsive: true, plugins: BASE_PLUGINS, scales: BASE_SCALES }}
          />
        </div>
      </div>
    </div>
  );
}
