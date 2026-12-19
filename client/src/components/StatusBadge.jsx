import React from "react";
import { useTranslation } from "react-i18next";

const COLORS = {
  Submitted: "bg-sage-100/90 text-sage-700 border-sage-200/80",
  "Under Review": "bg-[#E8F1F4] text-[#355E6B] border-[#C8DCE3]",
  "Assigned to Officer": "bg-[#ECEAF2] text-[#4E4563] border-[#D5D0E2]",
  "Worker Assigned": "bg-[#EFF2EC] text-[#3E5848] border-[#CDD9C9]",
  "Work in Progress": "bg-[#F8EFE5] text-[#8F5328] border-[#EAD5BF]",
  "Work Completed": "bg-[#E4F0EB] text-[#225742] border-[#C3DDD2]",
  "Verification Pending": "bg-[#F9ECE4] text-[#984F2A] border-[#EDD0BD]",
  Resolved: "bg-[#E0EFE6] text-[#1B4332] border-[#BAD6C4]",
  Closed: "bg-sage-100 text-sage-500 border-sage-200",
  Reopened: "bg-[#F9E7E5] text-[#8F3129] border-[#EBC6C2]",
};

export default function StatusBadge({ status }) {
  const { t } = useTranslation();
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border whitespace-nowrap ${
        COLORS[status] || "bg-sage-100 text-sage-700 border-sage-200"
      }`}
    >
      {t(`status.${status}`, status)}
    </span>
  );
}
