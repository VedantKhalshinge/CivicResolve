import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext.jsx";
import { LeafMark, MenuIcon, CloseIcon } from "./Icons.jsx";

export default function Navbar() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const dashboardPath = user
    ? { citizen: "/citizen", officer: "/officer", worker: "/worker", admin: "/admin" }[user.role]
    : "/";

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const navLinkClass = (path) =>
    `px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
      isActive(path)
        ? "bg-primary/10 text-primary"
        : "text-sage-700 hover:text-primary hover:bg-sage-100/70"
    }`;

  return (
    <header className="sticky top-0 z-[200] px-3 sm:px-6 pt-3">
      <nav
        className="max-w-7xl mx-auto rounded-full px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between transition-all"
        style={{
          background: "rgba(255, 255, 255, 0.76)",
          backdropFilter: "blur(20px) saturate(140%)",
          WebkitBackdropFilter: "blur(20px) saturate(140%)",
          border: "1px solid rgba(255, 255, 255, 0.85)",
          boxShadow:
            "0 8px 30px -12px rgba(27, 67, 50, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
        }}
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display font-bold text-lg text-primary tracking-tight group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shadow-sm group-hover:bg-primary-light transition-colors">
            <LeafMark className="w-4 h-4" />
          </span>
          <span>{t("app_name")}</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          <Link to="/track" className={navLinkClass("/track")}>
            {t("nav.track")}
          </Link>
          {!user && (
            <>
              <Link to="/login" className={navLinkClass("/login")}>
                {t("nav.login")}
              </Link>
              <Link to="/register" className="btn-primary text-sm px-5 py-2 ml-1">
                {t("nav.register")}
              </Link>
            </>
          )}
          {user && (
            <>
              <Link to={dashboardPath} className={navLinkClass(dashboardPath)}>
                Dashboard
              </Link>
              <div className="h-5 w-px bg-sage-200 mx-1.5" aria-hidden="true" />
              <span className="text-xs font-medium text-sage-600 px-2 hidden lg:inline capitalize">
                {user.name} · {user.role}
              </span>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="btn-secondary text-sm px-4 py-1.5"
              >
                {t("nav.logout")}
              </button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden p-2 rounded-full text-sage-700 hover:bg-sage-100/80 transition-colors"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile dropdown sheet */}
      {mobileOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 glass-strong p-4 flex flex-col gap-2">
          <Link
            to="/track"
            onClick={() => setMobileOpen(false)}
            className="px-4 py-2.5 rounded-2xl text-sm font-medium text-sage-800 hover:bg-sage-100/70"
          >
            {t("nav.track")}
          </Link>
          {!user ? (
            <>
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-2xl text-sm font-medium text-sage-800 hover:bg-sage-100/70"
              >
                {t("nav.login")}
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="btn-primary text-sm w-full mt-1"
              >
                {t("nav.register")}
              </Link>
            </>
          ) : (
            <>
              <Link
                to={dashboardPath}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-2xl text-sm font-medium text-sage-800 hover:bg-sage-100/70"
              >
                Dashboard
              </Link>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  logout();
                  navigate("/");
                }}
                className="btn-secondary text-sm w-full mt-1"
              >
                {t("nav.logout")}
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
