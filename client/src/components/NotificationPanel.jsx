import React, { useEffect, useState, useRef } from "react";
import api from "../api/axios.js";
import { BellIcon } from "./Icons.jsx";

export default function NotificationPanel() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const panelRef = useRef(null);

  const load = async () => {
    const { data } = await api.get("/notifications");
    setNotifications(data.notifications);
    setUnreadCount(data.unreadCount);
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  const markAll = async () => {
    await api.patch("/notifications/read-all");
    load();
  };

  return (
    <div className="relative z-40" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
        aria-expanded={open}
        className="relative w-10 h-10 rounded-full flex items-center justify-center border border-sage-200/90 bg-white/75 backdrop-blur-md text-sage-700 hover:text-primary hover:bg-white/95 transition-all shadow-sm"
      >
        <BellIcon className="w-[18px] h-[18px]" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-clay text-white text-[10px] font-semibold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center shadow-sm tabular">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2.5 w-80 sm:w-96 glass-strong bg-white/95 max-h-96 overflow-y-auto z-[120] shadow-xl">
          <div className="flex items-center justify-between px-4 py-3 border-b border-sage-200/70">
            <span className="font-display font-semibold text-sm text-sage-900">
              Notifications
            </span>
            <button
              type="button"
              onClick={markAll}
              className="text-xs font-medium text-primary hover:text-primary-light transition-colors"
            >
              Mark all read
            </button>
          </div>
          {notifications.length === 0 && (
            <div className="p-6 text-center text-sm text-sage-500">
              No notifications yet.
            </div>
          )}
          <div className="divide-y divide-sage-200/50">
            {notifications.map((n) => (
              <div
                key={n._id}
                className={`p-4 text-sm transition-colors ${
                  n.isRead ? "bg-transparent" : "bg-primary/[0.04]"
                }`}
              >
                <div className="font-medium text-sage-900 flex items-start gap-2">
                  {!n.isRead && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  )}
                  <span>{n.title}</span>
                </div>
                <div className="text-sage-600 text-xs mt-1 leading-relaxed">
                  {n.message}
                </div>
                <div className="text-[11px] text-sage-400 mt-1.5 tabular">
                  {new Date(n.createdAt).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
