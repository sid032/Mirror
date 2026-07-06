-- Mirror Backend Schema
-- Run this in Supabase SQL Editor (Dashboard → SQL Editor → New query)

-- 1. Profiles table (extends Supabase auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- 2. Quiz sessions
create table if not exists public.quiz_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  answers jsonb not null,
  personality_code text not null,
  spectrum_scores jsonb not null,
  completed_at timestamptz default now() not null,
  created_at timestamptz default now() not null
);

-- 3. Personalized inputs
create table if not exists public.personalized_inputs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  quiz_session_id uuid references public.quiz_sessions(id) on delete cascade not null,
  age integer not null,
  dependents integer not null default 0,
  income_band text not null,
  state text not null,
  homeowner boolean not null default false,
  has_mortgage boolean not null default false,
  primary_goal text not null,
  existing_assets text not null,
  created_at timestamptz default now() not null
);

-- 4. Recommendations
create table if not exists public.recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  quiz_session_id uuid references public.quiz_sessions(id) on delete cascade not null,
  personality_code text not null,
  allocation jsonb not null,
  holdings jsonb not null,
  phasing_guidance text not null,
  rationale text not null,
  narrative_depth text not null default 'moderate',
  created_at timestamptz default now() not null
);

-- 5. Backtest runs
create table if not exists public.backtest_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  recommendation_id uuid references public.recommendations(id) on delete cascade not null,
  start_date text not null,
  initial_amount numeric not null,
  monthly_contribution numeric not null default 0,
  results jsonb not null,
  created_at timestamptz default now() not null
);

-- 6. Subscriptions (Stripe integration)
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  stripe_customer_id text,
  stripe_subscription_id text,
  plan text not null default 'free',
  status text not null default 'active',
  current_period_end timestamptz,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Indexes for common queries
create index if not exists idx_quiz_sessions_user_id on public.quiz_sessions(user_id);
create index if not exists idx_personalized_inputs_user_id on public.personalized_inputs(user_id);
create index if not exists idx_recommendations_user_id on public.recommendations(user_id);
create index if not exists idx_backtest_runs_user_id on public.backtest_runs(user_id);
create index if not exists idx_subscriptions_stripe_customer on public.subscriptions(stripe_customer_id);

-- Row Level Security (RLS) policies
-- Users can only see and modify their own data

alter table public.profiles enable row level security;
alter table public.quiz_sessions enable row level security;
alter table public.personalized_inputs enable row level security;
alter table public.recommendations enable row level security;
alter table public.backtest_runs enable row level security;
alter table public.subscriptions enable row level security;

-- Profiles
create policy "Users can view their own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update their own profile"
  on public.profiles for update using (auth.uid() = id);
create policy "Users can insert their own profile"
  on public.profiles for insert with check (auth.uid() = id);

-- Quiz sessions
create policy "Users can view their own quiz sessions"
  on public.quiz_sessions for select using (auth.uid() = user_id);
create policy "Users can insert their own quiz sessions"
  on public.quiz_sessions for insert with check (auth.uid() = user_id);

-- Personalized inputs
create policy "Users can view their own inputs"
  on public.personalized_inputs for select using (auth.uid() = user_id);
create policy "Users can insert their own inputs"
  on public.personalized_inputs for insert with check (auth.uid() = user_id);
create policy "Users can update their own inputs"
  on public.personalized_inputs for update using (auth.uid() = user_id);

-- Recommendations
create policy "Users can view their own recommendations"
  on public.recommendations for select using (auth.uid() = user_id);
create policy "Users can insert their own recommendations"
  on public.recommendations for insert with check (auth.uid() = user_id);

-- Backtest runs
create policy "Users can view their own backtests"
  on public.backtest_runs for select using (auth.uid() = user_id);
create policy "Users can insert their own backtests"
  on public.backtest_runs for insert with check (auth.uid() = user_id);

-- Subscriptions
create policy "Users can view their own subscription"
  on public.subscriptions for select using (auth.uid() = user_id);
create policy "Service role can manage subscriptions"
  on public.subscriptions for all using (true);

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  
  insert into public.subscriptions (user_id, plan, status)
  values (new.id, 'free', 'active');
  
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for auto-profile creation
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Updated_at trigger function
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.update_updated_at();

create trigger subscriptions_updated_at
  before update on public.subscriptions
  for each row execute function public.update_updated_at();
