-- =====================================================================
-- J Arts — Supabase schema
-- Run in: Supabase Dashboard > SQL Editor > New query > paste > Run
-- Safe to re-run.
-- =====================================================================

create extension if not exists "pgcrypto";

create table if not exists public.paintings (
  id          uuid primary key default gen_random_uuid(),
  title       text        not null,
  description text        not null,
  image_url   text        not null,            -- public URL from Supabase Storage
  price       numeric(10,2),                   -- optional; NULL = "pricing on enquiry"
  category    text        not null default 'Tanjore',
  created_at  timestamptz not null default now()
);

create index if not exists paintings_category_idx   on public.paintings (category);
create index if not exists paintings_created_at_idx on public.paintings (created_at desc);

-- ---------------------------------------------------------------------
-- Row Level Security: the public website may ONLY read.
-- Inserts/updates/deletes are done by you in the Supabase dashboard
-- (which bypasses RLS) — never from the website.
-- ---------------------------------------------------------------------
alter table public.paintings enable row level security;

drop policy if exists "Public can read paintings" on public.paintings;
create policy "Public can read paintings"
  on public.paintings for select
  to anon, authenticated
  using (true);

-- ---------------------------------------------------------------------
-- Storage: public bucket for painting images.
-- Public buckets serve files by URL without a read policy; uploads are
-- done from the dashboard only (no insert policy for anon).
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('paintings', 'paintings', true)
on conflict (id) do update set public = true;

-- ---------------------------------------------------------------------
-- Example row (uncomment, replace the URL with your uploaded image's public URL)
-- ---------------------------------------------------------------------
-- insert into public.paintings (title, description, image_url, price, category) values (
--   'Goddess Saraswati',
--   'Saraswati, goddess of knowledge and the arts, seated on a white lotus with the veena...',
--   'https://YOUR-PROJECT-REF.supabase.co/storage/v1/object/public/paintings/saraswati.webp',
--   null,
--   'Goddesses'
-- );
