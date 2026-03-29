"use client";

import { Plus } from "lucide-react";

interface FABProps {
  onClick: () => void;
  label?: string;
}

export default function FAB({ onClick, label = "Add Deadline" }: FABProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-20 right-4 z-30 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-90"
      style={{
        background: "linear-gradient(135deg, var(--emerald-dim), var(--emerald))",
        boxShadow: "0 4px 20px rgba(16,185,129,0.4)",
      }}
      aria-label={label}
      title={label}
    >
      <Plus size={24} color="white" />
    </button>
  );
}
