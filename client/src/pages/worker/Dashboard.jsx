import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { useAuth } from "../../context/AuthContext.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";
import PriorityBadge from "../../components/PriorityBadge.jsx";
import { CameraIcon, BriefcaseIcon, ClockIcon } from "../../components/Icons.jsx";

export default function WorkerDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const fileRefs = useRef({});

  const load = () => api.get("/staff/my-tasks").then(({ data }) => setTasks(data.tasks));
  useEffect(() => {
    load();
  }, []);

  const startWork = async (id) => {
    try {
      await api.post(`/complaints/${id}/start-work`);
      toast.success("Work started");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  const uploadCompletion = async (id, file) => {
    const formData = new FormData();
    formData.append("proof", file);
    try {
      await api.post(`/complaints/${id}/complete`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Completion evidence submitted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="card p-5 sm:p-6 mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-eucalyptus-muted">
          Field Worker Portal
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900 mt-0.5">
          My Tasks
        </h1>
        <p className="text-sage-600 text-sm mt-1">
          {user?.name} · {user?.department?.name}
        </p>
      </div>

      <div className="space-y-4">
        {tasks.map((t) => (
          <div key={t._id} className="card p-6">
            <div className="flex justify-between items-start flex-wrap gap-3">
              <div>
                <div className="font-display font-semibold text-sage-900">
                  <span className="tabular text-primary">{t.complaintId}</span>
                  <span className="text-sage-300 mx-2">·</span>
                  <span className="capitalize">{t.aiCategory?.replace("_", " ")}</span>
                </div>
                <div className="text-sm text-sage-600 mt-1">{t.location?.address}</div>
                {t.deadline && (
                  <div className="inline-flex items-center gap-1.5 text-xs text-sage-500 mt-2 tabular">
                    <ClockIcon className="w-3.5 h-3.5" />
                    Deadline: {new Date(t.deadline).toLocaleDateString()}
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <StatusBadge status={t.status} />
                <PriorityBadge priority={t.priority} />
              </div>
            </div>

            {t.workInstructions && (
              <p className="text-sm text-sage-700 glass-subtle px-4 py-3 mt-4 leading-relaxed">
                {t.workInstructions}
              </p>
            )}

            <div className="mt-4 flex gap-2.5 flex-wrap">
              {t.status === "Worker Assigned" && (
                <button className="btn-primary text-sm" onClick={() => startWork(t._id)}>
                  Start Work
                </button>
              )}
              {t.status === "Work in Progress" && (
                <>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={(el) => (fileRefs.current[t._id] = el)}
                    onChange={(e) => e.target.files[0] && uploadCompletion(t._id, e.target.files[0])}
                  />
                  <button
                    className="btn-primary text-sm"
                    onClick={() => fileRefs.current[t._id]?.click()}
                  >
                    <CameraIcon className="w-4 h-4" />
                    Upload Completion Photo
                  </button>
                </>
              )}
            </div>
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="card text-center py-14">
            <span className="w-12 h-12 mx-auto mb-3 rounded-full bg-sage-100 text-sage-500 flex items-center justify-center">
              <BriefcaseIcon className="w-5 h-5" />
            </span>
            <p className="text-sm font-medium text-sage-700">No tasks assigned yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
