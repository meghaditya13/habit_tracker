"use client";

import { Home, CalendarDays, Clock, BarChart2 } from "lucide-react";

type Tab = "home" | "history" | "deadlines" | "stats";

interface BottomNavProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

const tabs = [
  { key: "home" as Tab, label: "Home", icon: Home },
  { key: "history" as Tab, label: "History", icon: CalendarDays },
  { key: "deadlines" as Tab, label: "Deadlines", icon: Clock },
  { key: "stats" as Tab, label: "Stats", icon: BarChart2 },
];

export default function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 px-2 pb-safe"
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border)",
        paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))",
      }}
    >
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {tabs.map(({ key, label, icon: Icon }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              className="flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-all"
              style={{
                color: isActive ? "var(--emerald)" : "var(--text-muted)",
              }}
            >
              <Icon
                size={20}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
              <span className="text-xs font-medium">{label}</span>
              {isActive && (
                <span
                  className="absolute bottom-2 w-1 h-1 rounded-full"
                  style={{ background: "var(--emerald)" }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
