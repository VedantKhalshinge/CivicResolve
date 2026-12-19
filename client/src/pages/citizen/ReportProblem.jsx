import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import MapView from "../../components/MapView.jsx";

const STEPS = ["capture", "analyzing", "confirm"];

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
      toast.error(err.response?.data?.message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-1">{t("nav.report")}</h1>
      <p className="text-gray-500 text-sm mb-6">Step {STEPS.indexOf(step) + 1} of {STEPS.length}</p>

      {step === "capture" && (
        <div className="card space-y-6">
          <div>
            <label className="label">{t("report.upload_image")}</label>
            {imagePreview ? (
              <img src={imagePreview} alt="preview" className="w-full h-56 object-cover rounded-lg mb-2" />
            ) : (
              <div className="w-full h-40 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400">
                No image selected
              </div>
            )}
            <div className="flex gap-3 mt-2">
              <button type="button" className="btn-secondary text-sm" onClick={() => fileInputRef.current.click()}>
                Choose Photo
              </button>
              <button type="button" className="btn-secondary text-sm" onClick={() => { fileInputRef.current.setAttribute("capture", "environment"); fileInputRef.current.click(); }}>
                📷 {t("report.use_camera")}
              </button>
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])} />
          </div>

          <div>
            <label className="label">{t("report.description")}</label>
            <textarea className="input" rows={4} placeholder="Describe the problem in your own language..." value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div>
            <label className="label">Location</label>
            <button type="button" className="btn-secondary text-sm mb-2" onClick={detectLocation}>📍 {t("report.detect_location")}</button>
            {coords.lat && <MapView lat={coords.lat} lng={coords.lng} onChange={(lat, lng) => setCoords({ lat, lng })} />}
            {coords.lat && (
              <input className="input mt-2" placeholder="Address / landmark (optional)" value={address} onChange={(e) => setAddress(e.target.value)} />
            )}
            <p className="text-xs text-gray-400 mt-1">Drag the marker or click the map to adjust the exact location.</p>
          </div>

          <button className="btn-primary w-full" onClick={runAnalysis}>{t("report.analyze")}</button>
        </div>
      )}

      {step === "analyzing" && (
        <div className="card text-center py-16">
          <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-600">Analyzing image with AI, detecting language, and identifying the responsible department...</p>
        </div>
      )}

      {step === "confirm" && analysis && (
        <div className="card space-y-5">
          <img src={analysis.imageUrl} alt="analyzed" className="w-full h-56 object-cover rounded-lg" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-gray-400">{t("report.category")}</div>
              <div className="font-semibold capitalize">{analysis.aiCategory.replace("_", " ")}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">{t("report.confidence")}</div>
              <div className="font-semibold">{Math.round(analysis.aiConfidence * 100)}%</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">{t("report.priority")}</div>
              <div className="font-semibold">{analysis.priority}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">{t("report.department")}</div>
              <div className="font-semibold">{analysis.recommendedDepartment?.name || "General Department"}</div>
            </div>
          </div>

          {analysis.aiExplanation && <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{analysis.aiExplanation}</p>}

          <div>
            <label className="label">{t("report.original_description")}</label>
            <textarea className="input" rows={2} value={analysis.originalDescription} onChange={(e) => setAnalysis({ ...analysis, originalDescription: e.target.value })} />
          </div>
          {analysis.translatedDescription && analysis.originalLanguage !== "en" && (
            <div>
              <label className="label">{t("report.english_translation")}</label>
              <textarea className="input" rows={2} value={analysis.translatedDescription} onChange={(e) => setAnalysis({ ...analysis, translatedDescription: e.target.value })} />
            </div>
          )}

          <MapView lat={coords.lat} lng={coords.lng} onChange={(lat, lng) => setCoords({ lat, lng })} />

          <div className="flex gap-3">
            <button className="btn-secondary flex-1" onClick={() => setStep("capture")}>Back</button>
            <button disabled={submitting} className="btn-primary flex-1" onClick={submitComplaint}>
              {submitting ? "Submitting..." : t("report.confirm")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
