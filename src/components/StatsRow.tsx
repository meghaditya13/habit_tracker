"use client";

interface StatsRowProps {
  streak: number;
  longestStreak: number;
  monthRate: number;
  activeDeadlines: number;
}

export default function StatsRow({ streak, longestStreak, monthRate, activeDeadlines }: StatsRowProps) {
  const stats = [
    { label: "Current Streak", value: `${streak}d`, icon: "🔥" },
    { label: "Best Streak", value: `${longestStreak}d`, icon: "🏆" },
    { label: "This Month", value: `${monthRate}%`, icon: "📅" },
    { label: "Deadlines", value: activeDeadlines.toString(), icon: "⏰" },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 px-4 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl p-3 text-center transition-colors"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
          }}
        >
          <div className="text-lg mb-0.5">{stat.icon}</div>
          <div
            className="font-bold text-lg leading-none mb-1"
            style={{ color: "var(--text-primary)" }}
          >
            {stat.value}
          </div>
          <div className="text-xs leading-tight" style={{ color: "var(--text-muted)" }}>
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
