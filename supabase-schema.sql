-- Morning Bloom - Supabase Schema
-- Run this in your Supabase SQL Editor

-- Enable Row Level Security
-- We use a simple anonymous session approach via a device_id cookie
-- No auth needed — single user app

-- Breakfast logs table
CREATE TABLE IF NOT EXISTS breakfast_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id TEXT NOT NULL,
  logged_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(device_id, logged_date)
);

-- Deadlines table
CREATE TABLE IF NOT EXISTS deadlines (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id TEXT NOT NULL,
  title TEXT NOT NULL,
  due_date DATE NOT NULL,
  color TEXT DEFAULT 'emerald',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS breakfast_logs_device_date ON breakfast_logs(device_id, logged_date DESC);
CREATE INDEX IF NOT EXISTS deadlines_device_due ON deadlines(device_id, due_date ASC);

-- RLS Policies (open read/write filtered by device_id — no auth needed)
ALTER TABLE breakfast_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE deadlines ENABLE ROW LEVEL SECURITY;

-- Allow all operations — we rely on device_id as the user identifier
-- In production you'd want proper auth, but for a personal habit tracker this is fine
CREATE POLICY "allow_all_breakfast" ON breakfast_logs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_deadlines" ON deadlines FOR ALL USING (true) WITH CHECK (true);
