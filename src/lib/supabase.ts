import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type BreakfastLog = {
  id: string;
  device_id: string;
  logged_date: string;
  created_at: string;
};

export type Deadline = {
  id: string;
  device_id: string;
  title: string;
  due_date: string;
  color: string;
  created_at: string;
  updated_at: string;
};
