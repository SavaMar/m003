-- Contact form submissions. The website can ADD rows (anon insert) but never read them.
-- You read the leads in the Supabase dashboard (Table Editor), which uses admin access.
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new',
  intent text,
  message text,
  meeting text,
  location text,
  train text,
  place text,
  is_company boolean,
  company text,
  team text,
  name text,
  email text,
  phone text,
  source text
);

alter table public.leads enable row level security;

create policy "website can submit a lead"
  on public.leads for insert to anon
  with check (true);

grant insert on public.leads to anon;
