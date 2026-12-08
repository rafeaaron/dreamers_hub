-- Projects shown on the home page. Run once in the Supabase SQL Editor.

create table public.projects (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  description text not null,
  tags text[] not null default '{}',
  href text not null default '#',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Visitors may read and nothing else. With no insert, update or delete policy,
-- rows can only be changed from the Supabase dashboard.
alter table public.projects enable row level security;

revoke all on public.projects from anon, authenticated;
grant select on public.projects to anon, authenticated;

create policy "Anyone can read projects"
  on public.projects for select
  to anon, authenticated
  using (true);

-- Starter rows matching the previous placeholders. Edit or delete them any time.
insert into public.projects (slug, title, description, tags, sort_order) values
  ('placeholder-one', 'Placeholder Project One',
   'A short summary of the design or product, what problem it solves, and where it stands today.',
   array['Product design', 'UI'], 1),
  ('placeholder-two', 'Placeholder Project Two',
   'A short summary of the design or product, what problem it solves, and where it stands today.',
   array['Prototype', 'Mobile'], 2),
  ('placeholder-three', 'Placeholder Project Three',
   'A short summary of the design or product, what problem it solves, and where it stands today.',
   array['Web', 'Case study'], 3);
