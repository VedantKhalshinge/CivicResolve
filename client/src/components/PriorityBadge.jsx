import React from "react";

const STYLES = {
  Low: { wrap: "bg-sage-100/90 text-sage-700 border-sage-200/80", dot: "bg-sage-400" },
  Medium: { wrap: "bg-[#F8EFE5] text-[#8F5328] border-[#EAD5BF]", dot: "bg-[#C27A48]" },
  High: { wrap: "bg-[#F9EAE3] text-[#9A4024] border-[#ECCDBE]", dot: "bg-[#C45C39]" },
  Critical: { wrap: "bg-[#F9E7E5] text-[#8F3129] border-[#EBC6C2]", dot: "bg-[#B44C43]" },
};

export default function PriorityBadge({ priority }) {
  const s = STYLES[priority] || STYLES.Medium;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border whitespace-nowrap ${s.wrap}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
      {priority}
    </span>
  );
}
