import { supabase, BreakfastLog } from "./supabase";
import { format, subDays, differenceInCalendarDays } from "date-fns";

export async function fetchBreakfastLogs(deviceId: string, days = 90): Promise<BreakfastLog[]> {
  const since = format(subDays(new Date(), days), "yyyy-MM-dd");
  const { data, error } = await supabase
    .from("breakfast_logs")
    .select("*")
    .eq("device_id", deviceId)
    .gte("logged_date", since)
    .order("logged_date", { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function logBreakfastToday(deviceId: string): Promise<BreakfastLog> {
  const today = format(new Date(), "yyyy-MM-dd");
  const { data, error } = await supabase
    .from("breakfast_logs")
    .upsert({ device_id: deviceId, logged_date: today }, { onConflict: "device_id,logged_date" })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function removeBreakfastToday(deviceId: string): Promise<void> {
  const today = format(new Date(), "yyyy-MM-dd");
  const { error } = await supabase
    .from("breakfast_logs")
    .delete()
    .eq("device_id", deviceId)
    .eq("logged_date", today);

  if (error) throw error;
}

export function calculateStreak(logs: BreakfastLog[]): number {
  if (!logs.length) return 0;

  const loggedDates = new Set(logs.map((l) => l.logged_date));
  let streak = 0;
  let checkDate = new Date();

  // Check today first — if not logged yet, start from yesterday
  const today = format(checkDate, "yyyy-MM-dd");
  if (!loggedDates.has(today)) {
    checkDate = subDays(checkDate, 1);
  }

  while (true) {
    const dateStr = format(checkDate, "yyyy-MM-dd");
    if (loggedDates.has(dateStr)) {
      streak++;
      checkDate = subDays(checkDate, 1);
    } else {
      break;
    }
  }

  return streak;
}

export function calculateLongestStreak(logs: BreakfastLog[]): number {
  if (!logs.length) return 0;

  const sorted = [...logs].sort((a, b) => a.logged_date.localeCompare(b.logged_date));
  let longest = 1;
  let current = 1;

  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1].logged_date);
    const curr = new Date(sorted[i].logged_date);
    const diff = differenceInCalendarDays(curr, prev);

    if (diff === 1) {
      current++;
      longest = Math.max(longest, current);
    } else if (diff > 1) {
      current = 1;
    }
  }

  return longest;
}

export function calculateMonthRate(logs: BreakfastLog[]): number {
  const now = new Date();
  const monthStr = format(now, "yyyy-MM");
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const daysSoFar = Math.min(now.getDate(), daysInMonth);

  const thisMonthLogs = logs.filter((l) => l.logged_date.startsWith(monthStr));
  return Math.round((thisMonthLogs.length / daysSoFar) * 100);
}
