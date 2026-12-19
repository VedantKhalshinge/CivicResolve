import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import StatusBadge from "../../components/StatusBadge.jsx";
import PriorityBadge from "../../components/PriorityBadge.jsx";
import ComplaintTimeline from "../../components/ComplaintTimeline.jsx";
import MapView from "../../components/MapView.jsx";

export default function OfficerComplaintDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [assignForm, setAssignForm] = useState({ workerId: "", instructions: "", deadline: "" });
  const [completionDesc, setCompletionDesc] = useState("");
  const [comment, setComment] = useState("");

  const load = () => api.get(`/complaints/${id}`).then((res) => setData(res.data));
  useEffect(() => { load(); api.get("/staff/workers").then(({ data }) => setWorkers(data.workers)); }, [id]);

  if (!data) return <div className="max-w-4xl mx-auto px-4 py-10 text-gray-400">Loading...</div>;
  const { complaint, history } = data;

  const act = async (fn, ...args) => {
    try { await fn(...args); toast.success("Updated"); load(); }
    catch (err) { toast.error(err.response?.data?.message || "Action failed"); }
  };

  const review = () => act(() => api.post(`/complaints/${id}/review`, { comment }));
  const takeOwnership = () => act(() => api.post(`/complaints/${id}/assign-officer`, { comment }));
  const assignWorker = () => act(() => api.post(`/complaints/${id}/assign-worker`, assignForm));
  const verifyCompletion = () => act(() => api.post(`/complaints/${id}/verify-completion`, { completionDescription: completionDesc }));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-2xl font-bold">{complaint.complaintId}</h1>
          <p className="text-gray-500 text-sm">{complaint.citizen?.name} · {complaint.citizen?.phone}</p>
        </div>
        <div className="flex gap-2"><StatusBadge status={complaint.status} /><PriorityBadge priority={complaint.priority} /></div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card space-y-2">
          <img src={complaint.imageUrl} alt="" className="w-full h-56 object-cover rounded-lg" />
          <p className="text-sm"><span className="text-gray-400">Description:</span> {complaint.translatedDescription || complaint.originalDescription}</p>
          <p className="text-sm"><span className="text-gray-400">AI:</span> {complaint.aiCategory} ({Math.round((complaint.aiConfidence||0)*100)}%)</p>
        </div>
        <div className="card">
          <MapView lat={complaint.location.lat} lng={complaint.location.lng} height={220} />
          <p className="text-sm text-gray-500 mt-2">{complaint.location.address}</p>
        </div>
      </div>

      {complaint.status === "Submitted" && (
        <div className="card">
          <div className="font-semibold mb-2">Review Complaint</div>
          <textarea className="input mb-2" placeholder="Comment (optional)" value={comment} onChange={(e) => setComment(e.target.value)} />
          <button className="btn-primary" onClick={review}>Mark Under Review</button>
        </div>
      )}

      {complaint.status === "Under Review" && (
        <div className="card">
          <div className="font-semibold mb-2">Take Ownership</div>
          <button className="btn-primary" onClick={takeOwnership}>Assign to Me</button>
        </div>
      )}

      {complaint.status === "Assigned to Officer" && (
        <div className="card space-y-2">
          <div className="font-semibold mb-2">Assign Worker</div>
          <select className="input" value={assignForm.workerId} onChange={(e) => setAssignForm({ ...assignForm, workerId: e.target.value })}>
            <option value="">Select a worker</option>
            {workers.map((w) => <option key={w._id} value={w._id}>{w.name} ({w.currentWorkload} active)</option>)}
          </select>
          <textarea className="input" placeholder="Work instructions" value={assignForm.instructions} onChange={(e) => setAssignForm({ ...assignForm, instructions: e.target.value })} />
          <input type="date" className="input" value={assignForm.deadline} onChange={(e) => setAssignForm({ ...assignForm, deadline: e.target.value })} />
          <button className="btn-primary" disabled={!assignForm.workerId} onClick={assignWorker}>Assign Worker</button>
        </div>
      )}

      {complaint.completionProofUrl && complaint.status === "Work Completed" && (
        <div className="card">
          <div className="font-semibold mb-2">Review Worker Evidence</div>
          <img src={complaint.completionProofUrl} className="w-full h-48 object-cover rounded-lg mb-2" alt="" />
          <textarea className="input mb-2" placeholder="Completion description for the citizen" value={completionDesc} onChange={(e) => setCompletionDesc(e.target.value)} />
          <button className="btn-primary" disabled={!completionDesc.trim()} onClick={verifyCompletion}>Send to Citizen for Verification</button>
        </div>
      )}

      <div className="card">
        <div className="font-semibold mb-4">Status Timeline</div>
        <ComplaintTimeline history={history} />
      </div>
    </div>
  );
}
