import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { useAuth } from "../../context/AuthContext.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";
import PriorityBadge from "../../components/PriorityBadge.jsx";
import ComplaintTimeline from "../../components/ComplaintTimeline.jsx";
import MapView from "../../components/MapView.jsx";

export default function CitizenComplaintDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [reopenReason, setReopenReason] = useState("");

  const load = () => api.get(`/complaints/${id}`).then((res) => setData(res.data));
  useEffect(() => { load(); }, [id]);

  if (!data) return <div className="max-w-4xl mx-auto px-4 py-10 text-gray-400">Loading...</div>;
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
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-2xl font-bold">{complaint.complaintId}</h1>
          <p className="text-gray-500 text-sm capitalize">{complaint.aiCategory?.replace("_", " ")} · {complaint.department?.name}</p>
        </div>
        <div className="flex gap-2"><StatusBadge status={complaint.status} /><PriorityBadge priority={complaint.priority} /></div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card space-y-3">
          <img src={complaint.imageUrl} alt="complaint" className="w-full h-56 object-cover rounded-lg" />
          <div>
            <div className="text-xs text-gray-400">Original Description</div>
            <p className="text-sm">{complaint.originalDescription}</p>
          </div>
          {complaint.translatedDescription && (
            <div>
              <div className="text-xs text-gray-400">English Translation</div>
              <p className="text-sm">{complaint.translatedDescription}</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><span className="text-gray-400">AI Confidence:</span> {Math.round((complaint.aiConfidence || 0) * 100)}%</div>
            <div><span className="text-gray-400">Reported:</span> {new Date(complaint.createdAt).toLocaleDateString()}</div>
            {complaint.assignedOfficer && <div><span className="text-gray-400">Officer:</span> {complaint.assignedOfficer.name}</div>}
            {complaint.assignedWorker && <div><span className="text-gray-400">Worker:</span> {complaint.assignedWorker.name}</div>}
            {complaint.deadline && <div><span className="text-gray-400">Deadline:</span> {new Date(complaint.deadline).toLocaleDateString()}</div>}
          </div>
        </div>

        <div className="card">
          <div className="text-xs text-gray-400 mb-2">Location</div>
          <MapView lat={complaint.location.lat} lng={complaint.location.lng} height={220} />
          <p className="text-sm text-gray-500 mt-2">{complaint.location.address}</p>
        </div>
      </div>

      {complaint.completionProofUrl && (
        <div className="card">
          <div className="font-semibold mb-2">Completion Evidence</div>
          <img src={complaint.completionProofUrl} alt="completion proof" className="w-full h-56 object-cover rounded-lg mb-2" />
          {complaint.completionDescription && <p className="text-sm text-gray-600">{complaint.completionDescription}</p>}
        </div>
      )}

      {isOwner && complaint.status === "Verification Pending" && (
        <div className="card">
          <div className="font-semibold mb-3">Has this problem actually been solved?</div>
          <div className="flex gap-3 mb-3">
            <button className="btn-primary flex-1" onClick={() => verify(true)}>✅ Yes, it's resolved</button>
          </div>
          <textarea className="input mb-2" placeholder="If not resolved, tell us why..." value={reopenReason} onChange={(e) => setReopenReason(e.target.value)} />
          <button className="btn-secondary w-full" onClick={() => verify(false)} disabled={!reopenReason.trim()}>❌ No, reopen this complaint</button>
        </div>
      )}

      {isOwner && complaint.status === "Resolved" && !complaint.feedback?.rating && (
        <div className="card">
          <div className="font-semibold mb-3">Rate your experience</div>
          <div className="flex gap-1 mb-3 text-2xl">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} onClick={() => setRating(n)} className={n <= rating ? "text-accent" : "text-gray-300"}>★</button>
            ))}
          </div>
          <textarea className="input mb-3" placeholder="Additional feedback (optional)" value={feedback} onChange={(e) => setFeedback(e.target.value)} />
          <button className="btn-primary w-full" onClick={sendFeedback}>Submit Feedback</button>
        </div>
      )}

      <div className="card">
        <div className="font-semibold mb-4">Status Timeline</div>
        <ComplaintTimeline history={history} />
      </div>
    </div>
  );
}
