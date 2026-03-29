"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Plus, Pencil, Trash2, Clock } from "lucide-react";
import { Deadline } from "@/lib/supabase";
import { getDaysUntil, getUrgencyColor, formatCountdown } from "@/lib/deadlines";

interface DeadlinesSectionProps {
  deadlines: Deadline[];
  onAdd: () => void;
  onEdit: (deadline: Deadline) => void;
  onDelete: (id: string) => void;
}

const ACCENT_COLORS: Record<string, string> = {
  emerald: "#10b981",
  amber: "#f59e0b",
  blue: "#3b82f6",
  purple: "#8b5cf6",
  pink: "#ec4899",
  red: "#ef4444",
};

export default function DeadlinesSection({
  deadlines,
  onAdd,
  onEdit,
  onDelete,
}: DeadlinesSectionProps) {
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (confirmDelete === id) {
      onDelete(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  const upcoming = deadlines.filter((d) => getDaysUntil(d.due_date) >= 0);
  const overdue = deadlines.filter((d) => getDaysUntil(d.due_date) < 0);

  return (
    <section className="px-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h2
            className="font-semibold text-sm uppercase tracking-widest"
            style={{ color: "var(--text-secondary)" }}
          >
            Deadlines
          </h2>
          {deadlines.length > 0 && (
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: "var(--emerald-glow)", color: "var(--emerald)" }}
            >
              {deadlines.length}
            </span>
          )}
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95"
          style={{
            background: "var(--emerald-glow)",
            color: "var(--emerald)",
            border: "1px solid rgba(16,185,129,0.2)",
          }}
        >
          <Plus size={14} />
          Add
        </button>
      </div>

      {deadlines.length === 0 ? (
        <div
          className="rounded-2xl p-8 text-center"
          style={{ background: "var(--bg-card)", border: "1px dashed var(--border)" }}
        >
          <Clock size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            No deadlines yet
          </p>
          <button
            onClick={onAdd}
            className="mt-3 text-sm font-medium"
            style={{ color: "var(--emerald)" }}
          >
            + Add your first deadline
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {overdue.length > 0 && (
            <>
              <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>
                Overdue
              </p>
              {overdue.map((deadline) => (
                <DeadlineCard
                  key={deadline.id}
                  deadline={deadline}
                  onEdit={onEdit}
                  onDelete={handleDelete}
                  confirmDelete={confirmDelete}
                />
              ))}
              {upcoming.length > 0 && (
                <p className="text-xs uppercase tracking-widest mt-4 mb-2" style={{ color: "var(--text-muted)" }}>
                  Upcoming
                </p>
              )}
            </>
          )}
          {upcoming.map((deadline) => (
            <DeadlineCard
              key={deadline.id}
              deadline={deadline}
              onEdit={onEdit}
              onDelete={handleDelete}
              confirmDelete={confirmDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function DeadlineCard({
  deadline,
  onEdit,
  onDelete,
  confirmDelete,
}: {
  deadline: Deadline;
  onEdit: (d: Deadline) => void;
  onDelete: (id: string) => void;
  confirmDelete: string | null;
}) {
  const days = getDaysUntil(deadline.due_date);
  const urgencyClass = getUrgencyColor(days);
  const countdown = formatCountdown(days);
  const accentColor =
    ACCENT_COLORS[deadline.color] || ACCENT_COLORS.emerald;

  // Progress bar: show how close to due date (from created_at)
  const totalDays = Math.max(
    1,
    getDaysUntil(deadline.due_date) +
      Math.abs(
        Math.round(
          (new Date(deadline.due_date).getTime() -
            new Date(deadline.created_at).getTime()) /
            86400000
        ) - getDaysUntil(deadline.due_date)
      )
  );
  const progress = Math.max(0, Math.min(100, ((totalDays - days) / totalDays) * 100));

  return (
    <div
      className="rounded-2xl p-4 transition-all fade-slide-in"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderLeft: `3px solid ${accentColor}`,
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p
            className="font-medium text-sm leading-snug truncate"
            style={{ color: "var(--text-primary)" }}
          >
            {deadline.title}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            {format(new Date(deadline.due_date), "MMM d, yyyy")}
          </p>
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-lg border ${urgencyClass}`}
          >
            {countdown}
          </span>
          <button
            onClick={() => onEdit(deadline)}
            className="p-1.5 rounded-lg transition-colors"
            style={{ color: "var(--text-muted)" }}
            aria-label="Edit"
          >
            <Pencil size={13} />
          </button>
          <button
            onClick={() => onDelete(deadline.id)}
            className={`p-1.5 rounded-lg transition-colors ${
              confirmDelete === deadline.id ? "text-red-400" : ""
            }`}
            style={{
              color: confirmDelete === deadline.id ? "#ef4444" : "var(--text-muted)",
            }}
            aria-label="Delete"
            title={confirmDelete === deadline.id ? "Click again to confirm" : "Delete"}
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div
        className="mt-3 h-1 rounded-full overflow-hidden"
        style={{ background: "var(--border)" }}
      >
        <div
          className="h-full rounded-full progress-fill"
          style={{
            width: `${progress}%`,
            background: days < 0 ? "#ef4444" : days <= 3 ? "#f59e0b" : accentColor,
          }}
        />
      </div>
    </div>
  );
}
