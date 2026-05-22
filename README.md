# ASCENSION OS

A gamified productivity RPG for real-life leveling and **CSCA exam preparation** (June 27, 2026).

Inspired by Solo Leveling system UI, cyberpunk RPG mechanics, military academy training, and habit tracking — built as a next-generation self-improvement operating system.

## Features

- **Character System** — XP, levels, E→Monarch ranks, 7 stats, skill points, codename/titles
- **Daily Quests** — Morning protocol, class schedule (Mon/Wed vs Tue/Thu/Fri), study missions, Sunday boss fights
- **XP & Penalties** — Combo multipliers, streaks, level-up animations, achievements
- **Focus Mode** — Pomodoro (25m) & Deep Work (1h40m) with UI lock
- **CSCA Exam Ops** — Countdown, subject mastery, weak/moderate/strong topic tracker
- **Analytics** — XP history, heatmaps, weekly charts
- **Cyberpunk UI** — Glassmorphism, neon accents, Framer Motion animations

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion
- Zustand (persisted local state)
- Recharts
- Supabase schema included (`supabase/schema.sql`)

## Deploy to Vercel (fix “no app directory” error)

This project must be deployed from the **`goal` folder** (where `package.json` and `src/app` live).

**Wrong:** Git repo at `C:\Users\Sultan A` (home folder) — Vercel won’t find `src/app`.  
**Right:** Git repo inside `Desktop\file\goal` only.

### Steps

1. Open terminal in the project folder:
   ```bash
   cd "C:\Users\Sultan A\Desktop\file\goal"
   ```
2. Commit and push to GitHub (new repo named e.g. `ascension-os`):
   ```bash
   git add .
   git commit -m "Initial commit: Ascension OS"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/ascension-os.git
   git push -u origin main
   ```
3. On [vercel.com](https://vercel.com) → **Add New Project** → import that repo.
4. **Root Directory:** leave **empty** (or `.`) — not your user home folder.
5. Framework: **Next.js** (auto). Build: `npm run build`. Install: `npm install`.
6. Deploy.

If the repo is inside a monorepo, set Root Directory to `goal` (the folder that contains `src/app`).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

1. **Landing** — `/`
2. **Register** — `/register` (creates hunter profile)
3. **Dashboard** — `/dashboard`

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/login` | Authentication |
| `/register` | New hunter awakening |
| `/dashboard` | Command center |
| `/quests` | Daily quest log |
| `/focus` | Pomodoro & deep work |
| `/exam` | CSCA prep & boss fights |
| `/analytics` | Intel & XP history |

## Supabase Setup

1. Create a Supabase project
2. Run `supabase/schema.sql` in the SQL editor
3. Add env vars (future integration):

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Storage (local only)

All progress is saved in **your browser’s localStorage** on **your computer**:

- XP, quests, stats, focus sessions, achievements
- **No cloud database** — nothing leaves your machine unless you export data yourself
- Same browser = your save loads automatically
- Clear browser data = save is removed

Auth uses a local profile (no real email server). Run with `npm run dev` on your PC or deploy to Vercel — either way, saves stay in **whoever’s browser** opens the site (on your PC that’s still local to you).

## Your Schedule (Built-in)

**Morning:** 5:00 wake · shower/exercise · 1h40 deep study · read/ready

**Mon & Wed classes:** 10:40–13:05 · 14:50–16:25

**Tue, Thu, Fri classes:** 08:00–10:30 · 14:50–17:25

**Sunday:** Mock exam boss fight (+800 XP)

## Project Structure

```
src/
├── app/              # Pages & layouts
├── components/       # UI, dashboard, quests, focus, effects
├── lib/
│   ├── constants/    # Game config
│   ├── game/         # XP, quests, exam logic
│   ├── store/        # Zustand game state
│   └── types/        # TypeScript types
supabase/
└── schema.sql        # PostgreSQL schema
```

## License

Private — personal productivity system.
