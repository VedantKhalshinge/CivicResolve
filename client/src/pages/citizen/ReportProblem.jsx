import React, { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import MapView from "../../components/MapView.jsx";
import {
  CameraIcon,
  UploadIcon,
  MapPinIcon,
  SparkleIcon,
  ChevronLeftIcon,
} from "../../components/Icons.jsx";

const STEPS = [
  { id: "capture", label: "Details" },
  { id: "analyzing", label: "AI Analysis" },
  { id: "confirm", label: "Confirm" },
];

export default function ReportProblem() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const fileInputRef = useRef();

  const [step, setStep] = useState("capture");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [description, setDescription] = useState("");
  const [coords, setCoords] = useState({ lat: null, lng: null });
  const [address, setAddress] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [duplicatePopup, setDuplicatePopup] = useState(null);

  const currentIdx = STEPS.findIndex((s) => s.id === step);

  const handleFile = (file) => {
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => toast.error("Could not detect your location — you can set it manually on the map"),
      { enableHighAccuracy: true }
    );
  };

  const runAnalysis = async () => {
    if (!imageFile) return toast.error("Please upload or capture a photo first");
    if (!description.trim()) return toast.error("Please describe the problem");
    if (!coords.lat) return toast.error("Please detect or set the location first");

    setStep("analyzing");
    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("description", description);
      const { data } = await api.post("/complaints/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setAnalysis(data.analysis);
      setStep("confirm");
    } catch (err) {
      toast.error(err.response?.data?.message || "AI analysis failed");
      setStep("capture");
    }
  };

  const submitComplaint = async () => {
    setSubmitting(true);
    try {
      const { data } = await api.post("/complaints", {
        imageUrl: analysis.imageUrl,
        imagePublicId: analysis.imagePublicId,
        originalDescription: analysis.originalDescription,
        originalLanguage: analysis.originalLanguage,
        translatedDescription: analysis.translatedDescription,
        aiCategory: analysis.aiCategory,
        aiConfidence: analysis.aiConfidence,
        aiExplanation: analysis.aiExplanation,
        priority: analysis.priority,
        departmentId: analysis.recommendedDepartment?.id,
        lat: coords.lat,
        lng: coords.lng,
        address,
      });
      toast.success(`Complaint ${data.complaint.complaintId} submitted!`);
      navigate(`/citizen/complaints/${data.complaint._id}`);
    } catch (err) {
      if (err.response?.status === 409 && err.response?.data?.duplicate) {
        setDuplicatePopup(err.response.data);
        toast.error(err.response.data.message || "Complaint already reported");
      } else {
        toast.error(err.response?.data?.message || "Submission failed");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="card p-5 sm:p-6 mb-6">
        <Link
          to="/citizen"
          className="inline-flex items-center gap-1 text-xs font-semibold text-sage-600 hover:text-primary mb-3 transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-sage-900 mb-1">
          {t("nav.report")}
        </h1>
        <p className="text-sage-600 text-sm mb-5">
          Step {currentIdx + 1} of {STEPS.length}
        </p>

        {/* Calm pill step indicator */}
        <div className="flex items-center gap-2" aria-label="Progress">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex-1 flex flex-col gap-1.5">
            <div
              className={`h-1.5 rounded-full transition-colors duration-300 ${
                i <= currentIdx ? "bg-primary" : "bg-sage-200/80"
              }`}
            />
            <span
              className={`text-[11px] font-medium ${
                i <= currentIdx ? "text-primary" : "text-sage-500"
              }`}
            >
              {s.label}
            </span>
          </div>
        ))}
        </div>
      </div>

      {step === "capture" && (
        <div className="card space-y-6">
          <div>
            <label className="label">{t("report.upload_image")}</label>
            {imagePreview ? (
              <div className="rounded-2xl overflow-hidden border border-sage-200/80 mb-3">
                <img
                  src={imagePreview}
                  alt="preview"
                  className="w-full h-60 object-cover"
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  fileInputRef.current.removeAttribute("capture");
                  fileInputRef.current.click();
                }}
                className="w-full h-44 border-2 border-dashed border-sage-300/90 hover:border-primary/50 bg-white/40 hover:bg-white/65 rounded-2xl flex flex-col items-center justify-center gap-2 text-sage-500 transition-colors cursor-pointer"
              >
                <span className="w-11 h-11 rounded-full bg-sage-100/90 text-primary flex items-center justify-center">
                  <UploadIcon className="w-5 h-5" />
                </span>
                <span className="text-sm font-medium text-sage-700">
                  Tap to choose a photo
                </span>
                <span className="text-xs text-sage-500">JPG, PNG, or WebP</span>
              </button>
            )}
            <div className="flex flex-wrap gap-2.5 mt-3">
              <button
                type="button"
                className="btn-secondary text-sm px-4 py-2"
                onClick={() => {
                  fileInputRef.current.removeAttribute("capture");
                  fileInputRef.current.click();
                }}
              >
                <UploadIcon className="w-4 h-4" />
                Choose Photo
              </button>
              <button
                type="button"
                className="btn-secondary text-sm px-4 py-2"
                onClick={() => {
                  fileInputRef.current.setAttribute("capture", "environment");
                  fileInputRef.current.click();
                }}
              >
                <CameraIcon className="w-4 h-4" />
                {t("report.use_camera")}
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])}
            />
          </div>

          <div>
            <label className="label">{t("report.description")}</label>
            <textarea
              className="input"
              rows={4}
              placeholder="Describe the problem in your own language..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Location</label>
            <button
              type="button"
              className="btn-secondary text-sm px-4 py-2 mb-3"
              onClick={detectLocation}
            >
              <MapPinIcon className="w-4 h-4 text-primary" />
              {t("report.detect_location")}
            </button>
            {coords.lat && (
              <MapView
                lat={coords.lat}
                lng={coords.lng}
                onChange={(lat, lng) => setCoords({ lat, lng })}
              />
            )}
            {coords.lat && (
              <input
                className="input mt-3"
                placeholder="Address / landmark (optional)"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            )}
            <p className="text-xs text-sage-500 mt-2">
              Drag the marker or click the map to adjust the exact location.
            </p>
          </div>

          <button className="btn-primary w-full py-3" onClick={runAnalysis}>
            <SparkleIcon className="w-4 h-4" />
            {t("report.analyze")}
          </button>
        </div>
      )}

      {step === "analyzing" && (
        <div className="card text-center py-20">
          <div className="w-11 h-11 border-[3px] border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-5" />
          <div className="font-display font-semibold text-sage-900 mb-1.5">
            Analyzing your report…
          </div>
          <p className="text-sm text-sage-600 max-w-sm mx-auto leading-relaxed">
            Analyzing image with AI, detecting language, and identifying the responsible department.
          </p>
        </div>
      )}

      {step === "confirm" && analysis && (
        <div className="card space-y-5">
          <div className="rounded-2xl overflow-hidden border border-sage-200/80">
            <img
              src={analysis.imageUrl}
              alt="analyzed"
              className="w-full h-60 object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              {
                label: t("report.category"),
                value: analysis.aiCategory.replace("_", " "),
                cap: true,
              },
              {
                label: t("report.confidence"),
                value: `${Math.round(analysis.aiConfidence * 100)}%`,
                tab: true,
              },
              { label: t("report.priority"), value: analysis.priority },
              {
                label: t("report.department"),
                value: analysis.recommendedDepartment?.name || "General Department",
              },
            ].map((item) => (
              <div key={item.label} className="glass-subtle p-3.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-sage-500">
                  {item.label}
                </div>
                <div
                  className={`font-semibold text-sage-900 mt-1 ${item.cap ? "capitalize" : ""} ${
                    item.tab ? "tabular" : ""
                  }`}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {analysis.aiExplanation && (
            <div className="bg-primary/[0.06] border border-primary/15 text-sage-800 text-sm p-4 rounded-2xl leading-relaxed flex gap-3">
              <SparkleIcon className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <p>{analysis.aiExplanation}</p>
            </div>
          )}

          <div>
            <label className="label">{t("report.original_description")}</label>
            <textarea
              className="input"
              rows={2}
              value={analysis.originalDescription}
              onChange={(e) =>
                setAnalysis({ ...analysis, originalDescription: e.target.value })
              }
            />
          </div>
          {analysis.translatedDescription && analysis.originalLanguage !== "en" && (
            <div>
              <label className="label">{t("report.english_translation")}</label>
              <textarea
                className="input"
                rows={2}
                value={analysis.translatedDescription}
                onChange={(e) =>
                  setAnalysis({ ...analysis, translatedDescription: e.target.value })
                }
              />
            </div>
          )}

          <MapView
            lat={coords.lat}
            lng={coords.lng}
            onChange={(lat, lng) => setCoords({ lat, lng })}
          />

          <div className="flex gap-3 pt-1">
            <button className="btn-secondary flex-1" onClick={() => setStep("capture")}>
              Back
            </button>
            <button
              disabled={submitting}
              className="btn-primary flex-1"
              onClick={submitComplaint}
            >
              {submitting ? "Submitting..." : t("report.confirm")}
            </button>
          </div>
        </div>
      )}

      {/* Duplicate Complaint Popup */}
      {duplicatePopup && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-sage-900/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="duplicate-popup-title"
        >
          <div className="glass-strong max-w-md w-full p-6 sm:p-7 space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-accent-soft text-accent border border-accent/30 flex items-center justify-center mx-auto font-display font-bold text-xl">
              !
            </div>
            <h2
              id="duplicate-popup-title"
              className="font-display text-xl font-bold text-sage-900"
            >
              Complaint Already Reported
            </h2>
            <p className="text-sm text-sage-700 leading-relaxed">
              {duplicatePopup.message ||
                "A similar complaint from this location and department is already active."}
            </p>
            {duplicatePopup.existingComplaint && (
              <div className="glass-subtle p-4 text-left text-sm space-y-1.5">
                <div className="flex justify-between gap-2">
                  <span className="text-sage-500">Complaint ID</span>
                  <span className="font-semibold text-primary tabular">
                    {duplicatePopup.existingComplaint.complaintId}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-sage-500">Status</span>
                  <span className="font-medium text-sage-900">
                    {duplicatePopup.existingComplaint.status}
                  </span>
                </div>
                {duplicatePopup.existingComplaint.address && (
                  <div className="flex justify-between gap-2">
                    <span className="text-sage-500">Location</span>
                    <span className="text-sage-800 truncate max-w-[190px]">
                      {duplicatePopup.existingComplaint.address}
                    </span>
                  </div>
                )}
              </div>
            )}
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                className="btn-secondary flex-1"
                onClick={() => setDuplicatePopup(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn-primary flex-1"
                onClick={() => navigate("/citizen")}
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
