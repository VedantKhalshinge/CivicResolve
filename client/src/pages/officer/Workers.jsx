import React, { useEffect, useState } from "react";
import api from "../../api/axios.js";

export default function OfficerWorkers() {
  const [workers, setWorkers] = useState([]);
  useEffect(() => { api.get("/staff/workers").then(({ data }) => setWorkers(data.workers)); }, []);

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Department Workers</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {workers.map((w) => (
          <div key={w._id} className="card">
            <div className="font-semibold">{w.name}</div>
            <div className="text-sm text-gray-500">{w.email}</div>
            <div className="text-sm text-gray-500">{w.phone}</div>
            <div className="text-xs text-gray-400 mt-2">Skills: {w.skills?.join(", ") || "—"}</div>
            <div className="text-xs mt-1 inline-block bg-primary/10 text-primary px-2 py-0.5 rounded-full">
              {w.currentWorkload} active tasks
            </div>
          </div>
        ))}
        {workers.length === 0 && <div className="text-gray-400">No workers found for your department yet.</div>}
      </div>
    </div>
  );
}
