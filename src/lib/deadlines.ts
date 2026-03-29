import { supabase, Deadline } from "./supabase";
import { differenceInCalendarDays, format } from "date-fns";

export async function fetchDeadlines(deviceId: string): Promise<Deadline[]> {
  const { data, error } = await supabase
    .from("deadlines")
    .select("*")
    .eq("device_id", deviceId)
    .order("due_date", { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function createDeadline(
  deviceId: string,
  title: string,
  dueDate: string,
  color = "emerald"
): Promise<Deadline> {
  const { data, error } = await supabase
    .from("deadlines")
    .insert({ device_id: deviceId, title, due_date: dueDate, color })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateDeadline(
  id: string,
  title: string,
  dueDate: string,
  color: string
): Promise<Deadline> {
  const { data, error } = await supabase
    .from("deadlines")
    .update({ title, due_date: dueDate, color, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteDeadline(id: string): Promise<void> {
  const { error } = await supabase.from("deadlines").delete().eq("id", id);
  if (error) throw error;
}

export function getDaysUntil(dueDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return differenceInCalendarDays(due, today);
}

export function getUrgencyColor(days: number): string {
  if (days < 0) return "text-red-400 bg-red-400/10 border-red-400/20";
  if (days === 0) return "text-orange-400 bg-orange-400/10 border-orange-400/20";
  if (days <= 3) return "text-amber-400 bg-amber-400/10 border-amber-400/20";
  if (days <= 7) return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
  return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
}

export function formatCountdown(days: number): string {
  if (days < 0) return `${Math.abs(days)} day${Math.abs(days) !== 1 ? "s" : ""} overdue`;
  if (days === 0) return "Due today!";
  if (days === 1) return "Due tomorrow";
  return `${days} days left`;
}
