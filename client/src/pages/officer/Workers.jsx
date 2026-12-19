import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios.js";
import { ChevronLeftIcon, UsersIcon } from "../../components/Icons.jsx";

export default function OfficerWorkers() {
  const [workers, setWorkers] = useState([]);
  useEffect(() => {
    api.get("/staff/workers").then(({ data }) => setWorkers(data.workers));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="card p-5 sm:p-6 mb-6">
        <Link
          to="/officer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-sage-600 hover:text-primary mb-2 transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Officer Dashboard
        </Link>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900">
          Department Workers
        </h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {workers.map((w) => (
          <div key={w._id} className="card-hover p-5">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display font-semibold text-sm">
                {w.name?.charAt(0)?.toUpperCase() || "W"}
              </div>
              <span className="text-xs font-medium bg-sage-100/90 border border-sage-200/80 text-primary px-2.5 py-1 rounded-full tabular">
                {w.currentWorkload} active
              </span>
            </div>
            <div className="font-display font-semibold text-sage-900">{w.name}</div>
            <div className="text-sm text-sage-600 mt-0.5 truncate">{w.email}</div>
            {w.phone && <div className="text-xs text-sage-500 mt-0.5 tabular">{w.phone}</div>}
            <div className="text-xs text-sage-500 mt-3 pt-3 border-t border-sage-200/60">
              Skills: <span className="text-sage-700">{w.skills?.join(", ") || "—"}</span>
            </div>
          </div>
        ))}
      </div>

      {workers.length === 0 && (
        <div className="card text-center py-14">
          <span className="w-12 h-12 mx-auto mb-3 rounded-full bg-sage-100 text-sage-500 flex items-center justify-center">
            <UsersIcon className="w-5 h-5" />
          </span>
          <p className="text-sm text-sage-600">No workers found for your department yet.</p>
        </div>
      )}
    </div>
  );
}
