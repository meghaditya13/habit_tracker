"use client";

import { useEffect, useState, useCallback } from "react";
import { format } from "date-fns";
import { getDeviceId } from "@/lib/device";
import {
  fetchBreakfastLogs,
  logBreakfastToday,
  removeBreakfastToday,
  calculateStreak,
  calculateLongestStreak,
  calculateMonthRate,
} from "@/lib/breakfast";
import {
  fetchDeadlines,
  createDeadline,
  updateDeadline,
  deleteDeadline,
} from "@/lib/deadlines";
import { BreakfastLog, Deadline } from "@/lib/supabase";

import Header from "@/components/Header";
import StreakHero from "@/components/StreakHero";
import StatsRow from "@/components/StatsRow";
import HistoryGrid from "@/components/HistoryGrid";
import DeadlinesSection from "@/components/DeadlinesSection";
import DeadlineModal from "@/components/DeadlineModal";
import SettingsModal from "@/components/SettingsModal";
import BottomNav from "@/components/BottomNav";
import FAB from "@/components/FAB";
import HistoryView from "@/components/HistoryView";
import StatsView from "@/components/StatsView";

type Tab = "home" | "history" | "deadlines" | "stats";

export default function Home() {
  const [deviceId, setDeviceId] = useState<string>("");
  const [logs, setLogs] = useState<BreakfastLog[]>([]);
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);
  const [loading, setLoading] = useState(true);
  const [logLoading, setLogLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [showDeadlineModal, setShowDeadlineModal] = useState(false);
  const [editingDeadline, setEditingDeadline] = useState<Deadline | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Init device ID and load data
  useEffect(() => {
    const id = getDeviceId();
    setDeviceId(id);

    // Load theme
    const savedTheme = localStorage.getItem("morning_bloom_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.className = savedTheme;
    }

    Promise.all([fetchBreakfastLogs(id), fetchDeadlines(id)])
      .then(([logsData, deadlinesData]) => {
        setLogs(logsData);
        setDeadlines(deadlinesData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.className = next;
    localStorage.setItem("morning_bloom_theme", next);
  };

  // Derived state
  const today = format(new Date(), "yyyy-MM-dd");
  const loggedToday = logs.some((l) => l.logged_date === today);
  const streak = calculateStreak(logs);
  const longestStreak = calculateLongestStreak(logs);
  const monthRate = calculateMonthRate(logs);

  const handleLog = useCallback(async () => {
    if (!deviceId || logLoading) return;
    setLogLoading(true);
    try {
      const newLog = await logBreakfastToday(deviceId);
      setLogs((prev) => [newLog, ...prev.filter((l) => l.logged_date !== today)]);
    } catch (e) {
      console.error(e);
    } finally {
      setLogLoading(false);
    }
  }, [deviceId, today, logLoading]);

  const handleUnlog = useCallback(async () => {
    if (!deviceId || logLoading) return;
    setLogLoading(true);
    try {
      await removeBreakfastToday(deviceId);
      setLogs((prev) => prev.filter((l) => l.logged_date !== today));
    } catch (e) {
      console.error(e);
    } finally {
      setLogLoading(false);
    }
  }, [deviceId, today, logLoading]);

  const handleAddDeadline = async (title: string, dueDate: string, color: string) => {
    const newDeadline = await createDeadline(deviceId, title, dueDate, color);
    setDeadlines((prev) => [...prev, newDeadline].sort((a, b) => a.due_date.localeCompare(b.due_date)));
  };

  const handleEditDeadline = async (title: string, dueDate: string, color: string) => {
    if (!editingDeadline) return;
    const updated = await updateDeadline(editingDeadline.id, title, dueDate, color);
    setDeadlines((prev) =>
      prev.map((d) => (d.id === updated.id ? updated : d)).sort((a, b) => a.due_date.localeCompare(b.due_date))
    );
    setEditingDeadline(null);
  };

  const handleDeleteDeadline = async (id: string) => {
    await deleteDeadline(id);
    setDeadlines((prev) => prev.filter((d) => d.id !== id));
  };

  const handleClearOldLogs = async () => {
    // Client-side: just refresh data — in a real app you'd call an API
    const refreshed = await fetchBreakfastLogs(deviceId, 90);
    setLogs(refreshed);
  };

  const openAddDeadline = () => {
    setEditingDeadline(null);
    setShowDeadlineModal(true);
  };

  const openEditDeadline = (deadline: Deadline) => {
    setEditingDeadline(deadline);
    setShowDeadlineModal(true);
  };

  if (loading) {
    return (
      <div
        className="min-h-dvh flex flex-col items-center justify-center"
        style={{ background: "var(--bg-primary)" }}
      >
        <div className="text-4xl mb-4 animate-bounce">🌸</div>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Loading your morning...
        </p>
      </div>
    );
  }

  return (
    <div
      className="min-h-dvh"
      style={{ background: "var(--bg-primary)" }}
    >
      <Header
        onSettingsOpen={() => setShowSettings(true)}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      {/* Main scrollable content */}
      <main
        className="max-w-lg mx-auto pt-16 pb-24 overflow-y-auto"
        style={{ minHeight: "100dvh" }}
      >
        {/* Mobile date — shown in main on xs */}
        <p
          className="text-center text-xs pt-2 pb-1 sm:hidden"
          style={{ color: "var(--text-muted)" }}
        >
          {format(new Date(), "EEEE, MMMM d, yyyy")}
        </p>

        {activeTab === "home" && (
          <>
            <StreakHero
              streak={streak}
              loggedToday={loggedToday}
              onLog={handleLog}
              onUnlog={handleUnlog}
              loading={logLoading}
            />
            <StatsRow
              streak={streak}
              longestStreak={longestStreak}
              monthRate={monthRate}
              activeDeadlines={deadlines.length}
            />
            <HistoryGrid logs={logs} days={49} />
            <DeadlinesSection
              deadlines={deadlines}
              onAdd={openAddDeadline}
              onEdit={openEditDeadline}
              onDelete={handleDeleteDeadline}
            />
          </>
        )}

        {activeTab === "history" && <HistoryView logs={logs} />}

        {activeTab === "deadlines" && (
          <div className="pt-4">
            <DeadlinesSection
              deadlines={deadlines}
              onAdd={openAddDeadline}
              onEdit={openEditDeadline}
              onDelete={handleDeleteDeadline}
            />
          </div>
        )}

        {activeTab === "stats" && <StatsView logs={logs} />}
      </main>

      {/* FAB for add deadline on deadlines + home tab */}
      {(activeTab === "deadlines" || activeTab === "home") && (
        <FAB onClick={openAddDeadline} />
      )}

      {/* Bottom nav */}
      <BottomNav active={activeTab} onChange={setActiveTab} />

      {/* Modals */}
      <DeadlineModal
        open={showDeadlineModal}
        deadline={editingDeadline}
        onClose={() => {
          setShowDeadlineModal(false);
          setEditingDeadline(null);
        }}
        onSave={editingDeadline ? handleEditDeadline : handleAddDeadline}
      />

      <SettingsModal
        open={showSettings}
        onClose={() => setShowSettings(false)}
        logs={logs}
        deadlines={deadlines}
        onClearOldLogs={handleClearOldLogs}
      />
    </div>
  );
}
