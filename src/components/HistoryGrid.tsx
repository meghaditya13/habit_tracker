"use client";

import { format, subDays, isToday } from "date-fns";
import { BreakfastLog } from "@/lib/supabase";

interface HistoryGridProps {
  logs: BreakfastLog[];
  days?: number;
}

export default function HistoryGrid({ logs, days = 63 }: HistoryGridProps) {
  const loggedSet = new Set(logs.map((l) => l.logged_date));
  const today = new Date();

  // Build array of days from oldest to newest, in rows of 7
  const allDays = Array.from({ length: days }, (_, i) => {
    const date = subDays(today, days - 1 - i);
    const dateStr = format(date, "yyyy-MM-dd");
    return {
      date,
      dateStr,
      logged: loggedSet.has(dateStr),
      isToday: isToday(date),
      dayLabel: format(date, "EEE")[0],
      fullLabel: format(date, "MMM d"),
    };
  });

  return (
    <section className="px-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-sm uppercase tracking-widest" style={{ color: "var(--text-secondary)" }}>
          History
        </h2>
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
          Last {days} days
        </span>
      </div>

      {/* Day labels row */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div key={i} className="text-center text-xs" style={{ color: "var(--text-muted)" }}>
            {d}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-1">
        {allDays.map(({ dateStr, logged, isToday: isTodayDate, fullLabel }) => (
          <div
            key={dateStr}
            className="day-dot aspect-square rounded-lg flex items-center justify-center cursor-default relative group"
            style={{
              background: logged
                ? "var(--emerald)"
                : "var(--bg-card)",
              border: isTodayDate
                ? "2px solid var(--emerald)"
                : "1px solid var(--border)",
              opacity: logged ? 1 : 0.5,
            }}
            title={fullLabel}
          >
            {logged && (
              <span className="text-white text-xs font-bold">✓</span>
            )}
            {/* Tooltip */}
            <div
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-10"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              {fullLabel}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
