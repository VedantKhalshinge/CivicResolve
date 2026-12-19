import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";
import PriorityBadge from "./PriorityBadge.jsx";
import { FileTextIcon } from "./Icons.jsx";

export default function ComplaintTable({ complaints, basePath }) {
  if (!complaints?.length) {
    return (
      <div className="card text-center py-14">
        <span className="w-12 h-12 mx-auto mb-3 rounded-full bg-sage-100/90 text-sage-500 flex items-center justify-center">
          <FileTextIcon className="w-5 h-5" />
        </span>
        <p className="text-sm font-medium text-sage-700">No complaints found.</p>
        <p className="text-xs text-sage-500 mt-1">Reports matching your filters will appear here.</p>
      </div>
    );
  }

  return (
    <div className="card p-0 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-sage-200/70 bg-sage-50/60 text-sage-600 text-left text-xs uppercase tracking-wider font-semibold">
              <th className="px-5 py-3.5">ID</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Priority</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Location</th>
              <th className="px-5 py-3.5 text-right">Reported</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sage-200/50">
            {complaints.map((c) => (
              <tr
                key={c._id}
                className="transition-colors hover:bg-white/60"
              >
                <td className="px-5 py-4 whitespace-nowrap">
                  <Link
                    to={`${basePath}/${c._id}`}
                    className="inline-flex items-center font-semibold text-primary hover:text-primary-light transition-colors tabular"
                  >
                    {c.complaintId}
                  </Link>
                </td>
                <td className="px-5 py-4 capitalize text-sage-800 font-medium whitespace-nowrap">
                  {c.aiCategory?.replace("_", " ")}
                </td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <PriorityBadge priority={c.priority} />
                </td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <StatusBadge status={c.status} />
                </td>
                <td className="px-5 py-4 text-sage-600 max-w-[210px] truncate">
                  {c.location?.address || "—"}
                </td>
                <td className="px-5 py-4 text-sage-500 text-right tabular whitespace-nowrap">
                  {new Date(c.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
