import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { useAuth } from "../../context/AuthContext.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";
import PriorityBadge from "../../components/PriorityBadge.jsx";
import ComplaintTimeline from "../../components/ComplaintTimeline.jsx";
import MapView from "../../components/MapView.jsx";
import {
  CheckCircleIcon,
  XCircleIcon,
  StarIcon,
  ChevronLeftIcon,
} from "../../components/Icons.jsx";

export default function CitizenComplaintDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [reopenReason, setReopenReason] = useState("");

  const load = () => api.get(`/complaints/${id}`).then((res) => setData(res.data));
  useEffect(() => {
    load();
  }, [id]);

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-14">
        <div className="card text-center py-14 text-sage-500 text-sm">Loading complaint details…</div>
      </div>
    );
  }
  const { complaint, history } = data;
  const isOwner = complaint.citizen._id === user?._id || complaint.citizen === user?._id;

  const verify = async (confirmed) => {
    try {
      await api.post(`/complaints/${id}/verify`, { confirmed, reason: reopenReason });
      toast.success(confirmed ? "Thanks for confirming!" : "Complaint reopened");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Action failed");
    }
  };

  const sendFeedback = async () => {
    try {
      await api.post(`/complaints/${id}/feedback`, { rating, comment: feedback });
      toast.success("Feedback submitted — thank you!");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit feedback");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="card p-5 sm:p-6">
        <Link
          to="/citizen"
          className="inline-flex items-center gap-1 text-xs font-semibold text-sage-600 hover:text-primary mb-3 transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="flex items-start sm:items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900 tabular">
              {complaint.complaintId}
            </h1>
            <p className="text-sage-600 text-sm capitalize mt-1">
              {complaint.aiCategory?.replace("_", " ")} · {complaint.department?.name}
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
            <img
              src={complaint.imageUrl}
              alt="complaint"
              className="w-full h-56 object-cover"
            />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-sage-500 mb-1">
              Original Description
            </div>
            <p className="text-sm text-sage-800 leading-relaxed">
              {complaint.originalDescription}
            </p>
          </div>
          {complaint.translatedDescription && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-sage-500 mb-1">
                English Translation
              </div>
              <p className="text-sm text-sage-800 leading-relaxed">
                {complaint.translatedDescription}
              </p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-sage-200/60 text-sm">
            <div>
              <span className="text-sage-500 text-xs block">AI Confidence</span>
              <span className="font-medium text-sage-900 tabular">
                {Math.round((complaint.aiConfidence || 0) * 100)}%
              </span>
            </div>
            <div>
              <span className="text-sage-500 text-xs block">Reported</span>
              <span className="font-medium text-sage-900 tabular">
                {new Date(complaint.createdAt).toLocaleDateString()}
              </span>
            </div>
            {complaint.assignedOfficer && (
              <div>
                <span className="text-sage-500 text-xs block">Officer</span>
                <span className="font-medium text-sage-900">{complaint.assignedOfficer.name}</span>
              </div>
            )}
            {complaint.assignedWorker && (
              <div>
                <span className="text-sage-500 text-xs block">Worker</span>
                <span className="font-medium text-sage-900">{complaint.assignedWorker.name}</span>
              </div>
            )}
            {complaint.deadline && (
              <div>
                <span className="text-sage-500 text-xs block">Deadline</span>
                <span className="font-medium text-sage-900 tabular">
                  {new Date(complaint.deadline).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="card flex flex-col">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-sage-500 mb-3">
            Location
          </div>
          <MapView lat={complaint.location.lat} lng={complaint.location.lng} height={260} />
          <p className="text-sm text-sage-600 mt-3 leading-relaxed">{complaint.location.address}</p>
        </div>
      </div>

      {complaint.completionProofUrl && (
        <div className="card">
          <div className="font-display font-semibold text-sage-900 mb-3">
            Completion Evidence
          </div>
          <div className="rounded-2xl overflow-hidden border border-sage-200/80 mb-3">
            <img
              src={complaint.completionProofUrl}
              alt="completion proof"
              className="w-full h-60 object-cover"
            />
          </div>
          {complaint.completionDescription && (
            <p className="text-sm text-sage-700 leading-relaxed">
              {complaint.completionDescription}
            </p>
          )}
        </div>
      )}

      {isOwner && complaint.status === "Verification Pending" && (
        <div className="card space-y-4">
          <div className="font-display font-semibold text-sage-900">
            Has this problem actually been solved?
          </div>
          <button className="btn-primary w-full sm:w-auto" onClick={() => verify(true)}>
            <CheckCircleIcon className="w-4 h-4" />
            Yes, it's resolved
          </button>
          <div className="pt-2 border-t border-sage-200/60 space-y-2.5">
            <textarea
              className="input"
              rows={2}
              placeholder="If not resolved, tell us why..."
              value={reopenReason}
              onChange={(e) => setReopenReason(e.target.value)}
            />
            <button
              className="btn-secondary w-full"
              onClick={() => verify(false)}
              disabled={!reopenReason.trim()}
            >
              <XCircleIcon className="w-4 h-4 text-clay" />
              No, reopen this complaint
            </button>
          </div>
        </div>
      )}

      {isOwner && complaint.status === "Resolved" && !complaint.feedback?.rating && (
        <div className="card">
          <div className="font-display font-semibold text-sage-900 mb-3">
            Rate your experience
          </div>
          <div className="flex gap-1.5 mb-4">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`Rate ${n} out of 5 stars`}
                onClick={() => setRating(n)}
                className={`p-1 rounded-full transition-colors ${
                  n <= rating ? "text-accent" : "text-sage-300 hover:text-sage-400"
                }`}
              >
                <StarIcon className="w-7 h-7" filled={n <= rating} />
              </button>
            ))}
          </div>
          <textarea
            className="input mb-3"
            rows={2}
            placeholder="Additional feedback (optional)"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
          <button className="btn-primary w-full sm:w-auto" onClick={sendFeedback}>
            Submit Feedback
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
