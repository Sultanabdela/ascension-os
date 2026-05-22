-- ASCENSION OS — Supabase / PostgreSQL Schema
-- Run in Supabase SQL Editor after creating a project

-- Extensions
create extension if not exists "uuid-ossp";

-- Profiles (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  codename text not null,
  title text default 'Awakened',
  avatar_url text,
  avatar_emoji text default '🗡',
  level int default 1 check (level >= 1),
  xp bigint default 0 check (xp >= 0),
  skill_points int default 3 check (skill_points >= 0),
  rank text default 'E' check (rank in ('E','D','C','B','A','S','MONARCH')),
  streak int default 0,
  combo_multiplier numeric(3,2) default 1.0,
  study_hours_total numeric(10,2) default 0,
  focus_minutes_total int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Character stats (1:1 with profile)
create table public.character_stats (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  knowledge int default 10 check (knowledge between 0 and 100),
  discipline int default 10,
  focus int default 10,
  endurance int default 10,
  intelligence int default 10,
  consistency int default 10,
  strength int default 10,
  updated_at timestamptz default now()
);

-- Daily quests
create table public.quests (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  quest_key text not null,
  title text not null,
  description text,
  category text not null,
  difficulty text not null,
  xp_reward int not null,
  scheduled_time text,
  duration_minutes int,
  completed boolean default false,
  progress int default 0,
  max_progress int default 1,
  quest_date date not null default current_date,
  completed_at timestamptz,
  created_at timestamptz default now(),
  unique (user_id, quest_key, quest_date)
);

-- XP transaction log
create table public.xp_events (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount int not null,
  reason text not null,
  event_type text not null check (event_type in ('gain', 'penalty')),
  created_at timestamptz default now()
);

create index idx_xp_events_user_date on public.xp_events(user_id, created_at desc);

-- Focus sessions
create table public.focus_sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  session_type text not null check (session_type in ('pomodoro', 'deep_work')),
  duration_minutes int not null,
  started_at timestamptz not null,
  ended_at timestamptz,
  completed boolean default false,
  xp_earned int default 0,
  created_at timestamptz default now()
);

-- Achievements
create table public.achievements (
  id text primary key,
  title text not null,
  description text not null,
  icon text,
  xp_bonus int default 0
);

create table public.user_achievements (
  user_id uuid references public.profiles(id) on delete cascade,
  achievement_id text references public.achievements(id) on delete cascade,
  unlocked_at timestamptz default now(),
  primary key (user_id, achievement_id)
);

-- Exam subjects & topics
create table public.exam_subjects (
  id text primary key,
  name text not null,
  sort_order int default 0
);

create table public.exam_topics (
  id uuid primary key default uuid_generate_v4(),
  subject_id text references public.exam_subjects(id) on delete cascade,
  name text not null,
  sort_order int default 0
);

create table public.user_topic_mastery (
  user_id uuid references public.profiles(id) on delete cascade,
  topic_id uuid references public.exam_topics(id) on delete cascade,
  mastery int default 0 check (mastery between 0 and 100),
  status text default 'weak' check (status in ('weak', 'moderate', 'strong')),
  updated_at timestamptz default now(),
  primary key (user_id, topic_id)
);

-- Daily reports (analytics)
create table public.daily_reports (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  report_date date not null,
  xp_gained int default 0,
  xp_lost int default 0,
  quests_completed int default 0,
  study_minutes int default 0,
  focus_minutes int default 0,
  unique (user_id, report_date)
);

-- Notifications
create table public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  title text not null,
  message text not null,
  read boolean default false,
  created_at timestamptz default now()
);

-- RLS policies
alter table public.profiles enable row level security;
alter table public.character_stats enable row level security;
alter table public.quests enable row level security;
alter table public.xp_events enable row level security;
alter table public.focus_sessions enable row level security;
alter table public.user_achievements enable row level security;
alter table public.user_topic_mastery enable row level security;
alter table public.daily_reports enable row level security;
alter table public.notifications enable row level security;

create policy "Users own profile" on public.profiles for all using (auth.uid() = id);
create policy "Users own stats" on public.character_stats for all using (auth.uid() = user_id);
create policy "Users own quests" on public.quests for all using (auth.uid() = user_id);
create policy "Users own xp" on public.xp_events for all using (auth.uid() = user_id);
create policy "Users own focus" on public.focus_sessions for all using (auth.uid() = user_id);
create policy "Users own achievements" on public.user_achievements for all using (auth.uid() = user_id);
create policy "Users own mastery" on public.user_topic_mastery for all using (auth.uid() = user_id);
create policy "Users own reports" on public.daily_reports for all using (auth.uid() = user_id);
create policy "Users own notifications" on public.notifications for all using (auth.uid() = user_id);

-- Trigger: create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, codename)
  values (new.id, coalesce(new.raw_user_meta_data->>'codename', split_part(new.email, '@', 1)));
  insert into public.character_stats (user_id) values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
