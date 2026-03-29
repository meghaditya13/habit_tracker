"use client";

import { X, Download, Trash2, Info } from "lucide-react";
import { BreakfastLog } from "@/lib/supabase";
import { Deadline } from "@/lib/supabase";
import { format } from "date-fns";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  logs: BreakfastLog[];
  deadlines: Deadline[];
  onClearOldLogs: () => void;
}

export default function SettingsModal({
  open,
  onClose,
  logs,
  deadlines,
  onClearOldLogs,
}: SettingsModalProps) {
  if (!open) return null;

  const exportData = () => {
    const data = {
      exported_at: new Date().toISOString(),
      breakfast_logs: logs.map((l) => l.logged_date),
      deadlines: deadlines.map((d) => ({
        title: d.title,
        due_date: d.due_date,
        color: d.color,
      })),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `morning-bloom-export-${format(new Date(), "yyyy-MM-dd")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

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
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-lg" style={{ color: "var(--text-primary)" }}>
            Settings
          </h2>
          <button onClick={onClose} className="p-2 rounded-lg" style={{ color: "var(--text-muted)" }}>
            <X size={18} />
          </button>
        </div>

        {/* Stats */}
        <div
          className="rounded-2xl p-4 mb-4"
          style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Info size={14} style={{ color: "var(--text-muted)" }} />
            <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
              Your Data
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span style={{ color: "var(--text-muted)" }}>Breakfast logs: </span>
              <span style={{ color: "var(--text-primary)" }}>{logs.length}</span>
            </div>
            <div>
              <span style={{ color: "var(--text-muted)" }}>Deadlines: </span>
              <span style={{ color: "var(--text-primary)" }}>{deadlines.length}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <button
            onClick={exportData}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
            }}
          >
            <Download size={16} style={{ color: "var(--emerald)" }} />
            Export Data as JSON
          </button>

          <button
            onClick={() => {
              if (confirm("Remove all breakfast logs older than 90 days?")) {
                onClearOldLogs();
                onClose();
              }
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
            }}
          >
            <Trash2 size={16} className="text-red-400" />
            Clear Old Logs (&gt;90 days)
          </button>
        </div>

        <p className="text-xs mt-4 text-center" style={{ color: "var(--text-muted)" }}>
          Data is stored securely in Supabase and tied to this device.
        </p>
      </div>
    </div>
  );
}
