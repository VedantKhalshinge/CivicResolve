import React from "react";
import StatusBadge from "./StatusBadge.jsx";

export default function ComplaintTimeline({ history }) {
  return (
    <ol className="relative border-l-2 border-sage-200 ml-3.5 space-y-6">
      {history.map((h, idx) => (
        <li key={h._id || idx} className="ml-6 relative">
          <span
            className="absolute -left-[33px] top-0.5 flex items-center justify-center w-5 h-5 rounded-full bg-white/90 border-2 border-primary/35 shadow-sm"
            aria-hidden="true"
          >
            <span className="w-2 h-2 bg-primary rounded-full" />
          </span>
          <div className="flex items-center gap-2.5 flex-wrap">
            <StatusBadge status={h.newStatus} />
            <span className="text-xs text-sage-500 tabular">
              {new Date(h.createdAt).toLocaleString()}
            </span>
          </div>
          <p className="text-sm text-sage-700 mt-1.5 leading-relaxed">
            {h.comment}{" "}
            <span className="text-sage-500 text-xs">
              — by {h.actor?.name || "system"} ({h.actorRole})
            </span>
          </p>
        </li>
      ))}
    </ol>
  );
}
