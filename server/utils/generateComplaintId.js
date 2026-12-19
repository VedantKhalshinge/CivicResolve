import Complaint from "../models/Complaint.js";

// Generates sequential, year-scoped complaint IDs like CIV-2026-000001
export const generateComplaintId = async () => {
  const year = new Date().getFullYear();
  const prefix = `CIV-${year}-`;
  const latest = await Complaint.findOne({ complaintId: new RegExp(`^${prefix}`) })
    .sort({ createdAt: -1 })
    .select("complaintId")
    .lean();

  let nextNumber = 1;
  if (latest?.complaintId) {
    const lastNum = parseInt(latest.complaintId.split("-")[2], 10);
    nextNumber = lastNum + 1;
  }
  return `${prefix}${String(nextNumber).padStart(6, "0")}`;
};
