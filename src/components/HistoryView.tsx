"use client";

import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, subMonths, addMonths } from "date-fns";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BreakfastLog } from "@/lib/supabase";

interface HistoryViewProps {
  logs: BreakfastLog[];
}

export default function HistoryView({ logs }: HistoryViewProps) {
  const [viewDate, setViewDate] = useState(new Date());
  const loggedSet = new Set(logs.map((l) => l.logged_date));

  const monthStart = startOfMonth(viewDate);
  const monthEnd = endOfMonth(viewDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDow = getDay(monthStart); // 0 = Sunday

  const monthLogs = days.filter((d) => loggedSet.has(format(d, "yyyy-MM-dd"))).length;
  const rate = Math.round((monthLogs / days.length) * 100);

  return (
    <div className="px-4 pt-2 pb-4">
      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setViewDate(subMonths(viewDate, 1))}
          className="p-2 rounded-xl"
          style={{ color: "var(--text-secondary)", background: "var(--bg-card)", border: "1px solid var(--border)" }}
        >
          <ChevronLeft size={16} />
        </button>
        <div className="text-center">
          <h2 className="font-semibold text-base" style={{ color: "var(--text-primary)" }}>
            {format(viewDate, "MMMM yyyy")}
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            {monthLogs}/{days.length} days · {rate}%
          </p>
        </div>
        <button
          onClick={() => setViewDate(addMonths(viewDate, 1))}
          className="p-2 rounded-xl"
          style={{ color: "var(--text-secondary)", background: "var(--bg-card)", border: "1px solid var(--border)" }}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Day of week labels */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="text-center text-xs py-1" style={{ color: "var(--text-muted)" }}>
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Empty cells for start offset */}
        {Array.from({ length: startDow }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {days.map((day) => {
          const dateStr = format(day, "yyyy-MM-dd");
          const isLogged = loggedSet.has(dateStr);
          const isToday = dateStr === format(new Date(), "yyyy-MM-dd");

          return (
            <div
              key={dateStr}
              className="aspect-square rounded-xl flex flex-col items-center justify-center text-xs font-medium transition-all"
              style={{
                background: isLogged ? "var(--emerald)" : "var(--bg-card)",
                border: isToday ? "2px solid var(--emerald)" : "1px solid var(--border)",
                color: isLogged ? "#fff" : "var(--text-secondary)",
                opacity: isLogged ? 1 : 0.6,
              }}
            >
              <span>{format(day, "d")}</span>
              {isLogged && <span className="text-[10px] opacity-80">✓</span>}
            </div>
          );
        })}
      </div>

      {/* Monthly rate bar */}
      <div className="mt-6 rounded-2xl p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
        <div className="flex justify-between text-xs mb-2">
          <span style={{ color: "var(--text-secondary)" }}>Monthly completion rate</span>
          <span style={{ color: "var(--emerald)" }} className="font-semibold">{rate}%</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
          <div
            className="h-full rounded-full progress-fill"
            style={{ width: `${rate}%`, background: "var(--emerald)" }}
          />
        </div>
      </div>
    </div>
  );
}
