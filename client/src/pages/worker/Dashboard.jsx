import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { useAuth } from "../../context/AuthContext.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";
import PriorityBadge from "../../components/PriorityBadge.jsx";

export default function WorkerDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const fileRefs = useRef({});

  const load = () => api.get("/staff/my-tasks").then(({ data }) => setTasks(data.tasks));
  useEffect(() => { load(); }, []);

  const startWork = async (id) => {
    try { await api.post(`/complaints/${id}/start-work`); toast.success("Work started"); load(); }
    catch (err) { toast.error(err.response?.data?.message || "Failed"); }
  };

  const uploadCompletion = async (id, file) => {
    const formData = new FormData();
    formData.append("proof", file);
    try {
      await api.post(`/complaints/${id}/complete`, formData, { headers: { "Content-Type": "multipart/form-data" } });
      toast.success("Completion evidence submitted");
      load();
    } catch (err) { toast.error(err.response?.data?.message || "Upload failed"); }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-1">My Tasks</h1>
      <p className="text-gray-500 text-sm mb-6">{user?.name} · {user?.department?.name}</p>

      <div className="space-y-4">
        {tasks.map((t) => (
          <div key={t._id} className="card">
            <div className="flex justify-between items-start flex-wrap gap-2">
              <div>
                <div className="font-semibold">{t.complaintId} — <span className="capitalize">{t.aiCategory?.replace("_", " ")}</span></div>
                <div className="text-sm text-gray-500">{t.location?.address}</div>
                {t.deadline && <div className="text-xs text-gray-400">Deadline: {new Date(t.deadline).toLocaleDateString()}</div>}
              </div>
              <div className="flex gap-2"><StatusBadge status={t.status} /><PriorityBadge priority={t.priority} /></div>
            </div>
            {t.workInstructions && <p className="text-sm bg-gray-50 rounded-lg p-2 mt-3">{t.workInstructions}</p>}

            <div className="mt-3 flex gap-2 flex-wrap">
              {t.status === "Worker Assigned" && <button className="btn-primary text-sm" onClick={() => startWork(t._id)}>Start Work</button>}
              {t.status === "Work in Progress" && (
                <>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={(el) => (fileRefs.current[t._id] = el)}
                    onChange={(e) => e.target.files[0] && uploadCompletion(t._id, e.target.files[0])}
                  />
                  <button className="btn-primary text-sm" onClick={() => fileRefs.current[t._id]?.click()}>Upload Completion Photo</button>
                </>
              )}
            </div>
          </div>
        ))}
        {tasks.length === 0 && <div className="text-gray-400">No tasks assigned yet.</div>}
      </div>
    </div>
  );
}
