import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import LanguageSelector from "../components/LanguageSelector.jsx";
import { LeafMark } from "../components/Icons.jsx";

export default function Login() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      login(data.user, data.token);
      const home =
        { citizen: "/citizen", officer: "/officer", worker: "/worker", admin: "/admin" }[
          data.user.role
        ] || "/";
      toast.success(`Welcome back, ${data.user.name}`);
      navigate(home);
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="flex justify-end mb-4">
          <LanguageSelector compact />
        </div>
        <div className="card p-7 sm:p-9">
          <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-5">
            <LeafMark className="w-5 h-5" />
          </div>
          <h1 className="font-display text-2xl font-bold text-sage-900 mb-1">
            {t("auth.login")}
          </h1>
          <p className="text-sage-600 text-sm mb-6 leading-relaxed">
            Citizens, Officers, Workers, and Administrators all sign in here.
          </p>
          <form onSubmit={submit} className="space-y-4">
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
              <label className="label">{t("auth.password")}</label>
              <input
                type="password"
                required
                className="input"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button disabled={loading} className="btn-primary w-full mt-2 py-3">
              {loading ? "Signing in..." : t("auth.login")}
            </button>
          </form>
          <p className="text-sm text-sage-600 mt-6 text-center">
            New citizen?{" "}
            <Link to="/register" className="text-primary font-semibold hover:underline">
              {t("auth.register")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
