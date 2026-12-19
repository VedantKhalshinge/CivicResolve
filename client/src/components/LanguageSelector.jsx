import React from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGES } from "../i18n/i18n.js";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import { GlobeIcon } from "./Icons.jsx";

export default function LanguageSelector({ compact = false }) {
  const { i18n } = useTranslation();
  const { user } = useAuth();

  const handleChange = async (code) => {
    i18n.changeLanguage(code);
    if (user) {
      try {
        await api.patch("/auth/language", { language: code });
      } catch {
        /* non-fatal */
      }
    }
  };

  if (compact) {
    return (
      <div className="inline-flex items-center gap-1.5 rounded-full border border-sage-200/90 bg-white/75 backdrop-blur-md px-3 py-1.5 text-sage-700 shadow-sm">
        <GlobeIcon className="w-3.5 h-3.5 text-primary/80" />
        <select
          aria-label="Select language"
          value={i18n.language}
          onChange={(e) => handleChange(e.target.value)}
          className="text-xs font-medium bg-transparent text-sage-800 focus:outline-none cursor-pointer pr-1"
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {LANGUAGES.map((l) => {
        const active = i18n.language === l.code;
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => handleChange(l.code)}
            aria-pressed={active}
            className={`p-4 rounded-2xl border text-left transition-all duration-200 backdrop-blur-md ${
              active
                ? "border-primary/50 bg-primary/10 text-primary shadow-sm"
                : "border-white/80 bg-white/60 text-sage-800 hover:bg-white/85 hover:border-eucalyptus/60"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium text-sm">{l.label}</span>
              <span
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  active ? "bg-primary" : "bg-sage-200"
                }`}
                aria-hidden="true"
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
