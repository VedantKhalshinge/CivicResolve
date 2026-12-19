import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import StatusBadge from "../../components/StatusBadge.jsx";
import PriorityBadge from "../../components/PriorityBadge.jsx";
import ComplaintTimeline from "../../components/ComplaintTimeline.jsx";
import MapView from "../../components/MapView.jsx";
import { ChevronLeftIcon } from "../../components/Icons.jsx";

export default function OfficerComplaintDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [assignForm, setAssignForm] = useState({ workerId: "", instructions: "", deadline: "" });
  const [completionDesc, setCompletionDesc] = useState("");
  const [comment, setComment] = useState("");

  const load = () => api.get(`/complaints/${id}`).then((res) => setData(res.data));
  useEffect(() => {
    load();
    api.get("/staff/workers").then(({ data }) => setWorkers(data.workers));
  }, [id]);

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-14">
        <div className="card text-center py-14 text-sage-500 text-sm">Loading complaint details…</div>
      </div>
    );
  }
  const { complaint, history } = data;

  const act = async (fn, ...args) => {
    try {
      await fn(...args);
      toast.success("Updated");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Action failed");
    }
  };

  const review = () => act(() => api.post(`/complaints/${id}/review`, { comment }));
  const takeOwnership = () => act(() => api.post(`/complaints/${id}/assign-officer`, { comment }));
  const assignWorker = () => act(() => api.post(`/complaints/${id}/assign-worker`, assignForm));
  const verifyCompletion = () =>
    act(() =>
      api.post(`/complaints/${id}/verify-completion`, { completionDescription: completionDesc })
    );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="card p-5 sm:p-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-sage-600 hover:text-primary mb-3 transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back
        </button>

        <div className="flex items-start sm:items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900 tabular">
              {complaint.complaintId}
            </h1>
            <p className="text-sage-600 text-sm mt-1">
              {complaint.citizen?.name} · {complaint.citizen?.phone}
            </p>
          </div>
          <div className="flex gap-2">
            <StatusBadge status={complaint.status} />
            <PriorityBadge priority={complaint.priority} />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card space-y-4">
          <div className="rounded-2xl overflow-hidden border border-sage-200/80">
            <img src={complaint.imageUrl} alt="" className="w-full h-56 object-cover" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-sage-500 mb-1">
              Description
            </div>
            <p className="text-sm text-sage-800 leading-relaxed">
              {complaint.translatedDescription || complaint.originalDescription}
            </p>
          </div>
          <div className="pt-2 border-t border-sage-200/60 flex items-center justify-between text-sm">
            <span className="text-sage-500">AI Classification</span>
            <span className="font-medium text-sage-900 capitalize tabular">
              {complaint.aiCategory?.replace("_", " ")} ({Math.round((complaint.aiConfidence || 0) * 100)}%)
            </span>
          </div>
        </div>

        <div className="card flex flex-col">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-sage-500 mb-3">
            Location
          </div>
          <MapView lat={complaint.location.lat} lng={complaint.location.lng} height={240} />
          <p className="text-sm text-sage-600 mt-3 leading-relaxed">{complaint.location.address}</p>
        </div>
      </div>

      {complaint.status === "Submitted" && (
        <div className="card space-y-3">
          <div className="font-display font-semibold text-sage-900">Review Complaint</div>
          <textarea
            className="input"
            rows={2}
            placeholder="Comment (optional)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <button className="btn-primary" onClick={review}>
            Mark Under Review
          </button>
        </div>
      )}

      {complaint.status === "Under Review" && (
        <div className="card space-y-3">
          <div className="font-display font-semibold text-sage-900">Take Ownership</div>
          <p className="text-sm text-sage-600">
            Assign this report to yourself to dispatch a field worker.
          </p>
          <button className="btn-primary" onClick={takeOwnership}>
            Assign to Me
          </button>
        </div>
      )}

      {(complaint.status === "Assigned to Officer" || complaint.status === "Reopened") && (
        <div className="card space-y-3">
          <div className="font-display font-semibold text-sage-900">Assign Worker</div>
          <select
            className="input"
            value={assignForm.workerId}
            onChange={(e) => setAssignForm({ ...assignForm, workerId: e.target.value })}
          >
            <option value="">Select a worker</option>
            {workers.map((w) => (
              <option key={w._id} value={w._id}>
                {w.name} ({w.currentWorkload} active)
              </option>
            ))}
          </select>
          <textarea
            className="input"
            rows={2}
            placeholder="Work instructions"
            value={assignForm.instructions}
            onChange={(e) => setAssignForm({ ...assignForm, instructions: e.target.value })}
          />
          <input
            type="date"
            className="input"
            value={assignForm.deadline}
            onChange={(e) => setAssignForm({ ...assignForm, deadline: e.target.value })}
          />
          <button
            className="btn-primary"
            disabled={!assignForm.workerId}
            onClick={assignWorker}
          >
            Assign Worker
          </button>
        </div>
      )}

      {complaint.completionProofUrl && complaint.status === "Work Completed" && (
        <div className="card space-y-3">
          <div className="font-display font-semibold text-sage-900">Review Worker Evidence</div>
          <div className="rounded-2xl overflow-hidden border border-sage-200/80">
            <img
              src={complaint.completionProofUrl}
              className="w-full h-56 object-cover"
              alt=""
            />
          </div>
          <textarea
            className="input"
            rows={2}
            placeholder="Completion description for the citizen"
            value={completionDesc}
            onChange={(e) => setCompletionDesc(e.target.value)}
          />
          <button
            className="btn-primary"
            disabled={!completionDesc.trim()}
            onClick={verifyCompletion}
          >
            Send to Citizen for Verification
          </button>
        </div>
      )}

      <div className="card">
        <div className="font-display font-semibold text-sage-900 mb-5">Status Timeline</div>
        <ComplaintTimeline history={history} />
      </div>
    </div>
  );
}
