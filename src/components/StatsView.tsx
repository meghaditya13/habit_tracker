"use client";

import { format, subDays, startOfWeek, eachDayOfInterval } from "date-fns";
import { BreakfastLog } from "@/lib/supabase";
import { calculateLongestStreak, calculateStreak, calculateMonthRate } from "@/lib/breakfast";

interface StatsViewProps {
  logs: BreakfastLog[];
}

export default function StatsView({ logs }: StatsViewProps) {
  const loggedSet = new Set(logs.map((l) => l.logged_date));
  const streak = calculateStreak(logs);
  const longestStreak = calculateLongestStreak(logs);
  const monthRate = calculateMonthRate(logs);

  // Last 12 weeks breakdown
  const weeks = Array.from({ length: 12 }, (_, wi) => {
    const weekEnd = subDays(new Date(), wi * 7);
    const weekStart = startOfWeek(weekEnd, { weekStartsOn: 0 });
    const days = eachDayOfInterval({ start: weekStart, end: weekEnd }).slice(0, 7);
    const count = days.filter((d) => loggedSet.has(format(d, "yyyy-MM-dd"))).length;
    return {
      label: format(weekStart, "MMM d"),
      count,
      pct: Math.round((count / 7) * 100),
    };
  }).reverse();

  // Day-of-week breakdown
  const dowCounts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  const dowTotal: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  logs.forEach((log) => {
    const dow = new Date(log.logged_date).getDay();
    dowCounts[dow]++;
  });
  // Count occurrences of each day in the log period
  const oldest = logs.length > 0 ? new Date(logs[logs.length - 1].logged_date) : new Date();
  const totalDays = Math.ceil((new Date().getTime() - oldest.getTime()) / 86400000) + 1;
  for (let i = 0; i < totalDays; i++) {
    const dow = subDays(new Date(), i).getDay();
    dowTotal[dow]++;
  }
  const dowLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dowData = dowLabels.map((label, i) => ({
    label,
    pct: dowTotal[i] > 0 ? Math.round((dowCounts[i] / dowTotal[i]) * 100) : 0,
  }));

  return (
    <div className="px-4 pt-2 pb-4 space-y-4">
      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Current Streak", value: `${streak} days`, icon: "🔥", color: "var(--emerald)" },
          { label: "Longest Streak", value: `${longestStreak} days`, icon: "🏆", color: "var(--amber)" },
          { label: "This Month", value: `${monthRate}%`, icon: "📅", color: "#3b82f6" },
          { label: "Total Logs", value: logs.length.toString(), icon: "🍳", color: "#8b5cf6" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl p-4"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="font-bold text-xl" style={{ color: s.color }}>
              {s.value}
            </div>
            <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Weekly bar chart */}
      <div
        className="rounded-2xl p-4"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
      >
        <h3 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--text-secondary)" }}>
          Last 12 Weeks
        </h3>
        <div className="flex items-end gap-1 h-24">
          {weeks.map((w) => (
            <div key={w.label} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t-md transition-all"
                style={{
                  height: `${Math.max(4, w.pct)}%`,
                  background: w.pct >= 80 ? "var(--emerald)" : w.pct >= 50 ? "var(--amber)" : "var(--border)",
                  minHeight: "4px",
                }}
                title={`${w.label}: ${w.count}/7 days`}
              />
            </div>
          ))}
        </div>
        <div className="flex gap-1 mt-1">
          {weeks.map((w, i) => (
            <div key={i} className="flex-1 text-center text-[9px]" style={{ color: "var(--text-muted)" }}>
              {i % 3 === 0 ? w.label.split(" ")[0] : ""}
            </div>
          ))}
        </div>
      </div>

      {/* Day of week breakdown */}
      <div
        className="rounded-2xl p-4"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
      >
        <h3 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--text-secondary)" }}>
          By Day of Week
        </h3>
        <div className="space-y-2">
          {dowData.map(({ label, pct }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="text-xs w-8" style={{ color: "var(--text-secondary)" }}>{label}</span>
              <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${pct}%`,
                    background: pct >= 80 ? "var(--emerald)" : pct >= 50 ? "var(--amber)" : "#ef4444",
                  }}
                />
              </div>
              <span className="text-xs w-8 text-right font-mono" style={{ color: "var(--text-muted)" }}>
                {pct}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
