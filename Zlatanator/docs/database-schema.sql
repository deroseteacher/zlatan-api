-- Zlatanator v1 production schema
-- Recommended for Supabase Postgres, Neon, or Vercel Postgres.

create table public.zlatanator_users (
  id uuid primary key default gen_random_uuid(),
  anonymous_id text unique,
  email text unique,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz
);

create table public.translation_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.zlatanator_users(id) on delete set null,
  request_hash text not null,
  input_text text not null,
  input_chars integer not null,
  output_text text,
  output_chars integer,
  language_code text not null,
  world_cup_mode boolean not null default false,
  safety_action text not null check (safety_action in ('allowed', 'softened', 'rejected')),
  model text not null,
  prompt_tokens integer,
  completion_tokens integer,
  total_cost_usd numeric(10, 6),
  cached boolean not null default false,
  created_at timestamptz not null default now()
);

create index translation_requests_request_hash_idx on public.translation_requests(request_hash);
create index translation_requests_created_at_idx on public.translation_requests(created_at desc);
create index translation_requests_language_idx on public.translation_requests(language_code);

create table public.share_events (
  id uuid primary key default gen_random_uuid(),
  translation_request_id uuid references public.translation_requests(id) on delete cascade,
  user_id uuid references public.zlatanator_users(id) on delete set null,
  event_type text not null check (event_type in ('copy', 'native_share', 'download_image', 'generate_another')),
  share_format text check (share_format in ('story', 'twitter', 'facebook', 'whatsapp')),
  created_at timestamptz not null default now()
);

create index share_events_created_at_idx on public.share_events(created_at desc);

create table public.rate_limit_events (
  id uuid primary key default gen_random_uuid(),
  identifier_hash text not null,
  endpoint text not null,
  allowed boolean not null,
  created_at timestamptz not null default now()
);

create index rate_limit_events_identifier_created_idx on public.rate_limit_events(identifier_hash, created_at desc);
