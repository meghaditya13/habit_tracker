# 🌸 Morning Bloom

A beautiful, minimal habit tracker for your breakfast streak and deadline countdowns. Built with **Next.js 14**, **Supabase**, and deployable to **Vercel** in minutes.

---

## ✨ Features

- **Breakfast Streak Tracker** — One-tap logging, animated streak number with glow effect
- **History Grid** — 7-week dot grid + full monthly calendar view
- **Deadline Countdowns** — Color-coded cards with urgency indicators and progress bars
- **Quick Stats** — Current streak, best streak, monthly rate, active deadlines
- **Weekly/Daily Stats Charts** — 12-week bar chart + day-of-week breakdown
- **Dark/Light Mode** — Toggleable, persisted to localStorage
- **PWA Ready** — Installable on iPhone/Android as a home screen app
- **Export** — Download your data as JSON
- **Mobile-first** — Bottom nav, FAB, safe area insets, touch-friendly

---

## 🚀 Deploy in 5 Minutes

### Step 1 — Set up Supabase

1. Go to [supabase.com](https://supabase.com) → **New Project**
2. Choose a name and region, wait for it to spin up
3. Go to **SQL Editor** → paste the contents of `supabase-schema.sql` → **Run**
4. Go to **Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Step 2 — Deploy to Vercel

**Option A — GitHub (recommended):**
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Add environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
   ```
4. Click **Deploy** — done! 🎉

**Option B — Vercel CLI:**
```bash
npm install -g vercel
cd morning-bloom
npm install
vercel
# Follow prompts, add env vars when asked
```

### Step 3 — Install as PWA (iPhone)

1. Open your Vercel URL in Safari
2. Tap the **Share** button → **Add to Home Screen**
3. Name it "Morning Bloom" → **Add**

---

## 🛠️ Local Development

```bash
# Clone / unzip the project
cd morning-bloom

# Install dependencies
npm install

# Copy env file and fill in your Supabase credentials
cp .env.local.example .env.local
# Edit .env.local with your values

# Start dev server
npm run dev
# Open http://localhost:3000
```

---

## 📁 Project Structure

```
morning-bloom/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout, PWA meta, fonts
│   │   ├── page.tsx          # Main dashboard (all state lives here)
│   │   └── globals.css       # CSS variables, dark/light theme, animations
│   ├── components/
│   │   ├── Header.tsx        # Fixed top bar with date + settings
│   │   ├── StreakHero.tsx     # Big streak number + log button
│   │   ├── StatsRow.tsx      # 4 quick stat cards
│   │   ├── HistoryGrid.tsx   # 7-week dot grid
│   │   ├── HistoryView.tsx   # Full calendar tab
│   │   ├── DeadlinesSection.tsx  # Deadline card list
│   │   ├── DeadlineModal.tsx # Add/edit deadline modal
│   │   ├── SettingsModal.tsx # Settings + export
│   │   ├── BottomNav.tsx     # Mobile tab bar
│   │   ├── FAB.tsx           # Floating action button
│   │   └── StatsView.tsx     # Charts + analytics tab
│   └── lib/
│       ├── supabase.ts       # Supabase client + types
│       ├── device.ts         # Stable device ID (anonymous user)
│       ├── breakfast.ts      # Log/unlog + streak calculations
│       └── deadlines.ts      # CRUD + countdown formatting
├── public/
│   └── manifest.json         # PWA manifest
├── supabase-schema.sql       # Run this in Supabase SQL editor
├── .env.local.example        # Copy to .env.local
└── vercel.json               # Vercel deployment config
```

---

## 🗄️ Database Schema

```sql
-- Breakfast logs (one row per day logged)
breakfast_logs (
  id UUID PRIMARY KEY,
  device_id TEXT,         -- anonymous user identifier
  logged_date DATE,       -- e.g. "2026-03-29"
  created_at TIMESTAMPTZ
)

-- Deadlines
deadlines (
  id UUID PRIMARY KEY,
  device_id TEXT,
  title TEXT,
  due_date DATE,
  color TEXT,             -- emerald | amber | blue | purple | pink | red
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
)
```

**Note on authentication:** This app uses a stable `device_id` stored in `localStorage` as an anonymous user identifier — perfect for a personal single-user app. No sign-up friction. If you want to sync across devices, replace `device_id` logic with Supabase Auth.

---

## 🎨 Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--emerald` | `#10b981` | Primary actions, streaks |
| `--amber` | `#f59e0b` | Warnings, best streak |
| `--bg-primary` | `#0c0e14` | Page background |
| `--bg-card` | `#161923` | Card backgrounds |
| `--border` | `#1e2535` | Card borders |
| Font | DM Sans + DM Mono | Google Fonts |

---

## 📱 PWA Icons

Add `icon-192.png` and `icon-512.png` to `/public/` for full PWA icon support. You can generate them from any emoji at [favicon.io](https://favicon.io/emoji-favicons/).

---

## 🔒 Privacy

All data is stored in your own Supabase project. Anthropic (or anyone else) has no access. Your `device_id` is generated locally and never linked to any personal information.
