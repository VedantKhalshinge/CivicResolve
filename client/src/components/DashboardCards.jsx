import React from "react";

export default function DashboardCards({ cards }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c) => {
        const accentColor = c.color || "#234E34";
        return (
          <div
            key={c.label}
            className="card p-5 relative overflow-hidden group hover:bg-white/80 hover:shadow-glass-hover"
          >
            <div
              className="w-8 h-1 rounded-full mb-4 opacity-80 transition-all duration-200 group-hover:w-12"
              style={{ backgroundColor: accentColor }}
              aria-hidden="true"
            />
            <div
              className="font-display text-3xl font-bold tabular leading-none"
              style={{ color: accentColor }}
            >
              {c.value}
            </div>
            <div className="text-xs font-medium text-sage-600 mt-2.5 tracking-wide">
              {c.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
