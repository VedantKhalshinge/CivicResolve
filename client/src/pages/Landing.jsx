import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSelector from "../components/LanguageSelector.jsx";
import { ParallaxHero } from "@/components/ui/wilderness";
import {
  LeafMark,
  ArrowRightIcon,
  SparkleIcon,
  RoadIcon,
  WasteIcon,
  LightIcon,
  WaterIcon,
  DrainIcon,
  CleanIcon,
} from "../components/Icons.jsx";

const CATEGORIES = [
  { Icon: RoadIcon, key: "pothole", label: "Potholes & Road Damage" },
  { Icon: WasteIcon, key: "garbage", label: "Garbage & Waste" },
  { Icon: LightIcon, key: "streetlight", label: "Broken Streetlights" },
  { Icon: WaterIcon, key: "water", label: "Water Leakage" },
  { Icon: DrainIcon, key: "drainage", label: "Drainage Issues" },
  { Icon: CleanIcon, key: "sanitation", label: "Sanitation & Cleanliness" },
];

const SNAPSHOT_STATS = [
  { label: "Complaints Resolved", value: "12,480+" },
  { label: "Avg. Resolution Time", value: "3.2 days" },
  { label: "Departments Onboarded", value: "18" },
  { label: "Languages Supported", value: "3" },
];

export default function Landing() {
  const { t } = useTranslation();

  return (
    <div>
      {/* Hero — Interactive Wilderness Parallax Stage */}
      <ParallaxHero
        title="CIVIC"
        className="-mt-[68px] sm:-mt-[76px] pt-28 sm:pt-32 pb-16 min-h-[92vh] flex items-center"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="card p-7 sm:p-10">
                <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide px-3.5 py-1.5 rounded-full mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-light" aria-hidden="true" />
                  AI-Powered · Multilingual · Real-time Tracking
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.12] tracking-tight text-sage-900 mb-5">
                  {t("landing.hero_title")}
                </h1>
                <p className="text-sage-700 text-lg leading-relaxed max-w-xl mb-8">
                  {t("landing.hero_subtitle")}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to="/register" className="btn-primary text-sm sm:text-base px-6 py-3">
                    {t("landing.report_btn")}
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                  <Link to="/track" className="btn-secondary text-sm sm:text-base px-6 py-3">
                    {t("landing.track_btn")}
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="card p-6 sm:p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-sage-600">
                    Live Platform Snapshot
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-light" aria-hidden="true" />
                    Active
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3.5">
                  {SNAPSHOT_STATS.map((s) => (
                    <div
                      key={s.label}
                      className="glass-subtle p-4 transition-colors hover:bg-white/75"
                    >
                      <div className="font-display text-2xl sm:text-[1.7rem] font-bold text-primary tabular">
                        {s.value}
                      </div>
                      <div className="text-xs text-sage-600 mt-1.5 leading-snug">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </ParallaxHero>

      {/* Soft atmospheric spacer below parallax hero */}
      <div className="h-10 sm:h-14" aria-hidden="true" />

      {/* How AI works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="card p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <SparkleIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-sage-900 mb-2">
              {t("landing.how_ai_title")}
            </h2>
            <p className="text-sage-600 leading-relaxed max-w-3xl text-sm sm:text-base">
              {t("landing.how_ai_body")}
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="inline-block card px-6 py-4 mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-eucalyptus-muted">
            Issue Categories
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-sage-900 mt-0.5">
            {t("landing.categories_title")}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map(({ Icon, key, label }) => (
            <div key={key} className="card-hover p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-sage-100/90 border border-sage-200/70 text-primary flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <span className="font-medium text-sage-900">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="inline-block card px-6 py-4 mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-eucalyptus-muted">
            Simple Process
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-sage-900 mt-0.5">
            {t("landing.how_it_works_title")}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {["step1", "step2", "step3", "step4"].map((s, i) => (
            <div key={s} className="card-hover p-6 flex flex-col">
              <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-display font-semibold text-sm mb-4 shadow-sm tabular">
                {i + 1}
              </div>
              <div className="font-display font-semibold text-sage-900 mb-1.5">
                {t(`landing.${s}`)}
              </div>
              <div className="text-sm text-sage-600 leading-relaxed">
                {t(`landing.${s}_body`)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Multilingual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        <div className="card p-7 sm:p-10">
          <h2 className="font-display text-2xl font-bold text-sage-900 mb-1.5">
            Available in your language
          </h2>
          <p className="text-sage-600 text-sm sm:text-base mb-6">
            CivicAI supports English, Hindi, and Marathi across the entire platform.
          </p>
          <LanguageSelector />
        </div>
      </section>

      {/* Footer */}
      <footer className="px-3 sm:px-6 pb-6">
        <div
          className="max-w-7xl mx-auto rounded-4xl text-sage-100/90 px-6 sm:px-10 py-12"
          style={{
            background: "rgba(23, 47, 36, 0.90)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: "1px solid rgba(183, 204, 185, 0.18)",
            boxShadow: "0 18px 40px -16px rgba(18, 46, 34, 0.35)",
          }}
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
            <div>
              <div className="flex items-center gap-2 text-white font-display font-bold text-lg mb-2.5">
                <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                  <LeafMark className="w-4 h-4" />
                </span>
                CivicAI
              </div>
              <p className="text-sage-200/80 leading-relaxed">{t("tagline")}</p>
            </div>
            <div>
              <div className="text-white font-medium mb-3">Platform</div>
              <ul className="space-y-2 text-sage-200/80">
                <li>
                  <Link to="/register" className="hover:text-white transition-colors">
                    Report a Problem
                  </Link>
                </li>
                <li>
                  <Link to="/track" className="hover:text-white transition-colors">
                    Track Complaint
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    Officer / Admin Login
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-white font-medium mb-3">Departments</div>
              <ul className="space-y-2 text-sage-200/80">
                <li>Road Department</li>
                <li>Waste Management</li>
                <li>Water & Drainage</li>
                <li>Electricity</li>
              </ul>
            </div>
            <div>
              <div className="text-white font-medium mb-3">Contact</div>
              <p className="text-sage-200/80">support@civicai.gov.in</p>
            </div>
          </div>
          <div className="border-t border-white/10 mt-10 pt-6 text-center text-sage-300/75 text-xs">
            © {new Date().getFullYear()} CivicResolve (CivicAI) · Vedant Khalshinge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
