"use client";

import { useEffect, useState } from "react";

interface StreakHeroProps {
  streak: number;
  loggedToday: boolean;
  onLog: () => void;
  onUnlog: () => void;
  loading: boolean;
}

function FlameIcon({ streak }: { streak: number }) {
  const size = streak === 0 ? 32 : Math.min(32 + streak * 0.8, 64);
  return (
    <div
      className="transition-all duration-500"
      style={{ fontSize: `${size}px`, lineHeight: 1 }}
    >
      {streak === 0 ? "🌱" : streak < 7 ? "🌿" : streak < 14 ? "🌾" : streak < 30 ? "🌸" : "🌺"}
    </div>
  );
}

export default function StreakHero({
  streak,
  loggedToday,
  onLog,
  onUnlog,
  loading,
}: StreakHeroProps) {
  const [animating, setAnimating] = useState(false);

  const handleLog = () => {
    if (loggedToday) {
      onUnlog();
    } else {
      setAnimating(true);
      setTimeout(() => setAnimating(false), 600);
      onLog();
    }
  };

  const motivational = [
    "Keep the chain alive ✨",
    "You're on a roll! 🎯",
    "Consistency is key 🗝️",
    "Building great habits 💪",
    "Every day counts 🌟",
  ];
  const msg = streak > 0 ? motivational[streak % motivational.length] : "Start your streak today 🌱";

  return (
    <section className="text-center py-8 px-4 fade-slide-in">
      {/* Glow ring behind number */}
      <div className="relative inline-flex flex-col items-center">
        <div
          className="absolute inset-0 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{
            background: loggedToday
              ? "radial-gradient(circle, var(--emerald) 0%, transparent 70%)"
              : "transparent",
            transform: "scale(1.5)",
          }}
        />

        <FlameIcon streak={streak} />

        {/* Streak number */}
        <div
          className={`font-bold leading-none mt-2 mb-1 transition-all duration-500 ${
            loggedToday && streak > 0 ? "streak-glow" : ""
          }`}
          style={{
            fontSize: "clamp(5rem, 20vw, 8rem)",
            color: loggedToday ? "var(--emerald)" : "var(--text-primary)",
            fontFamily: '"DM Sans", sans-serif',
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {streak}
        </div>

        <p
          className="text-base font-medium tracking-widest uppercase mb-1"
          style={{ color: "var(--text-secondary)", letterSpacing: "0.2em" }}
        >
          Breakfast Streak
        </p>

        <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
          {msg}
        </p>
      </div>

      {/* Log button */}
      <button
        onClick={handleLog}
        disabled={loading}
        className={`relative px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-300 active:scale-95 disabled:opacity-60 ${
          animating ? "check-pop" : ""
        }`}
        style={{
          background: loggedToday
            ? "var(--emerald)"
            : "linear-gradient(135deg, var(--emerald-dim), var(--emerald))",
          color: "#fff",
          boxShadow: loggedToday
            ? "0 4px 24px rgba(16,185,129,0.4)"
            : "0 4px 16px rgba(16,185,129,0.2)",
          minWidth: "220px",
        }}
      >
        {loading ? (
          <span className="flex items-center gap-2 justify-center">
            <span
              className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"
            />
            Loading...
          </span>
        ) : loggedToday ? (
          <span className="flex items-center gap-2 justify-center">
            <span className="text-lg">✓</span>
            Logged Today!
          </span>
        ) : (
          "🍳 I Had Breakfast Today"
        )}
      </button>

      {loggedToday && (
        <button
          onClick={onUnlog}
          className="mt-3 block mx-auto text-xs transition-opacity hover:opacity-80"
          style={{ color: "var(--text-muted)" }}
        >
          Undo
        </button>
      )}
    </section>
  );
}
