import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import toast from "react-hot-toast";
import { SearchIcon, ArrowRightIcon } from "../components/Icons.jsx";

export default function TrackComplaint() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [complaintId, setComplaintId] = useState("");

  const go = (e) => {
    e?.preventDefault();
    if (!user) {
      toast("Please log in to track your complaint");
      navigate("/login");
      return;
    }
    navigate("/citizen");
  };

  return (
    <div className="min-h-[76vh] flex items-center justify-center px-4 py-12">
      <div className="card max-w-md w-full text-center p-8 sm:p-10">
        <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-5">
          <SearchIcon className="w-5 h-5" />
        </div>
        <h1 className="font-display text-2xl font-bold text-sage-900 mb-2">
          Track Your Complaint
        </h1>
        <p className="text-sage-600 text-sm mb-6 leading-relaxed">
          Enter your Complaint ID or log in to see your full complaint history.
        </p>
        <form onSubmit={go} className="space-y-3">
          <input
            className="input text-center tabular"
            placeholder="e.g. CIV-2026-000001"
            value={complaintId}
            onChange={(e) => setComplaintId(e.target.value)}
          />
          <button type="submit" className="btn-primary w-full py-3">
            Continue
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
