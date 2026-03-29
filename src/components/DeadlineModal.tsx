"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { X } from "lucide-react";
import { Deadline } from "@/lib/supabase";

interface DeadlineModalProps {
  open: boolean;
  deadline?: Deadline | null;
  onClose: () => void;
  onSave: (title: string, dueDate: string, color: string) => Promise<void>;
}

const COLORS = [
  { key: "emerald", label: "Emerald", hex: "#10b981" },
  { key: "amber", label: "Amber", hex: "#f59e0b" },
  { key: "blue", label: "Blue", hex: "#3b82f6" },
  { key: "purple", label: "Purple", hex: "#8b5cf6" },
  { key: "pink", label: "Pink", hex: "#ec4899" },
  { key: "red", label: "Red", hex: "#ef4444" },
];

export default function DeadlineModal({ open, deadline, onClose, onSave }: DeadlineModalProps) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [color, setColor] = useState("emerald");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setTitle(deadline?.title || "");
      setDueDate(deadline?.due_date || format(new Date(), "yyyy-MM-dd"));
      setColor(deadline?.color || "emerald");
      setError("");
    }
  }, [open, deadline]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError("Please enter a title");
      return;
    }
    if (!dueDate) {
      setError("Please pick a due date");
      return;
    }
    setSaving(true);
    try {
      await onSave(title.trim(), dueDate, color);
      onClose();
    } catch (e) {
      setError("Failed to save. Try again.");
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 modal-backdrop"
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md rounded-3xl p-6 fade-slide-in"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          boxShadow: "0 25px 80px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-lg" style={{ color: "var(--text-primary)" }}>
            {deadline ? "Edit Deadline" : "New Deadline"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg"
            style={{ color: "var(--text-muted)" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Title input */}
        <div className="mb-4">
          <label className="block text-xs font-medium mb-1.5 uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Submit thesis draft"
            autoFocus
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
            }}
            onFocus={(e) => (e.target.style.borderColor = "var(--emerald)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        </div>

        {/* Due date */}
        <div className="mb-4">
          <label className="block text-xs font-medium mb-1.5 uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Due Date
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
            }}
            onFocus={(e) => (e.target.style.borderColor = "var(--emerald)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
          />
        </div>

        {/* Color picker */}
        <div className="mb-6">
          <label className="block text-xs font-medium mb-2 uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Color
          </label>
          <div className="flex gap-2">
            {COLORS.map((c) => (
              <button
                key={c.key}
                onClick={() => setColor(c.key)}
                className="w-8 h-8 rounded-full transition-transform active:scale-90"
                style={{
                  background: c.hex,
                  outline: color === c.key ? `3px solid ${c.hex}` : "none",
                  outlineOffset: "2px",
                  transform: color === c.key ? "scale(1.15)" : "scale(1)",
                }}
                title={c.label}
                aria-label={c.label}
              />
            ))}
          </div>
        </div>

        {error && (
          <p className="text-xs text-red-400 mb-3">{error}</p>
        )}

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl text-sm font-medium transition-all"
            style={{
              background: "var(--bg-secondary)",
              color: "var(--text-secondary)",
              border: "1px solid var(--border)",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-all active:scale-95 disabled:opacity-60"
            style={{ background: "var(--emerald)" }}
          >
            {saving ? "Saving..." : deadline ? "Save Changes" : "Add Deadline"}
          </button>
        </div>
      </div>
    </div>
  );
}
