import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ roles, children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3 text-sage-600">
        <div className="w-8 h-8 border-[3px] border-primary/25 border-t-primary rounded-full animate-spin" />
        <span className="text-sm font-medium">Loading your workspace…</span>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) {
    const home =
      { citizen: "/citizen", officer: "/officer", worker: "/worker", admin: "/admin" }[user.role] ||
      "/";
    return <Navigate to={home} replace />;
  }
  return children;
}
