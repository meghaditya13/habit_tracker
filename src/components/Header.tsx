"use client";

import { format } from "date-fns";
import { Settings, Sun, Moon } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  onSettingsOpen: () => void;
  theme: "dark" | "light";
  onThemeToggle: () => void;
}

export default function Header({ onSettingsOpen, theme, onThemeToggle }: HeaderProps) {
  const today = new Date();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 px-4 h-14 flex items-center justify-between"
      style={{
        background: "linear-gradient(to bottom, var(--bg-primary) 60%, transparent)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      {/* App name */}
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold tracking-tight" style={{ color: "var(--emerald)" }}>
          🌸 Morning Bloom
        </span>
      </div>

      {/* Date */}
      <div
        className="absolute left-1/2 -translate-x-1/2 text-sm font-medium hidden sm:block"
        style={{ color: "var(--text-secondary)" }}
      >
        {format(today, "EEEE, MMMM d, yyyy")}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <button
          onClick={onThemeToggle}
          className="p-2 rounded-lg transition-colors"
          style={{ color: "var(--text-secondary)" }}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          onClick={onSettingsOpen}
          className="p-2 rounded-lg transition-colors"
          style={{ color: "var(--text-secondary)" }}
          aria-label="Settings"
        >
          <Settings size={18} />
        </button>
      </div>
    </header>
  );
}
