import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import LanguageSelector from "../components/LanguageSelector.jsx";
import { LeafMark } from "../components/Icons.jsx";

// Public registration is citizen-only by design — role is never sent from this form,
// and the backend hardcodes it server-side regardless.
export default function Register() {
  const { t, i18n } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", {
        ...form,
        preferredLanguage: i18n.language,
      });
      login(data.user, data.token);
      toast.success("Account created!");
      navigate("/citizen");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg space-y-4">
        <div className="card p-5 sm:p-6">
          <label className="label">{t("auth.select_language")}</label>
          <LanguageSelector />
        </div>
        <div className="card p-7 sm:p-9">
          <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-5">
            <LeafMark className="w-5 h-5" />
          </div>
          <h1 className="font-display text-2xl font-bold text-sage-900 mb-1">
            {t("auth.register")}
          </h1>
          <p className="text-sage-600 text-sm mb-6 leading-relaxed">
            Create your citizen account to report and track civic problems.
          </p>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label">{t("auth.name")}</label>
              <input
                required
                className="input"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="label">{t("auth.email")}</label>
              <input
                type="email"
                required
                className="input"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="label">{t("auth.phone")}</label>
              <input
                className="input"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="label">{t("auth.password")}</label>
              <input
                type="password"
                required
                minLength={6}
                className="input"
                placeholder="At least 6 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button disabled={loading} className="btn-primary w-full mt-2 py-3">
              {loading ? "Creating account..." : t("auth.register")}
            </button>
          </form>
          <p className="text-sm text-sage-600 mt-6 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              {t("auth.login")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
