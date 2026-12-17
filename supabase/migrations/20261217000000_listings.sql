-- Inserate der Unternehmensbörse
create table if not exists public.listings (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,                 -- Teil der Adresse: /unternehmensboerse/<slug>
  title       text not null,
  category    text not null,                        -- Branche, z. B. 'IT & Software'
  location    text not null,                        -- Anzeige, z. B. 'Nähe Nürnberg, Bayern'
  country     text not null check (country in ('Deutschland', 'Österreich', 'Schweiz')),
  region      text,
  deal_type   text not null check (deal_type in ('Asset Deal', 'Beteiligung', 'Mantelgesellschaft')),
  price_label text not null default 'Preis auf Anfrage',
  image_url   text,                                 -- z. B. öffentliche URL aus dem Storage-Bucket 'listing-images'
  summary     text,
  published   boolean not null default false,       -- erst sichtbar, wenn true
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists listings_published_created_idx on public.listings (published, created_at desc);

-- Row Level Security: Besucher dürfen nur freigegebene Inserate lesen.
alter table public.listings enable row level security;

drop policy if exists "Freigegebene Inserate sind öffentlich" on public.listings;
create policy "Freigegebene Inserate sind öffentlich"
  on public.listings for select
  to anon, authenticated
  using (published = true);

-- updated_at automatisch pflegen
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;

drop trigger if exists listings_set_updated_at on public.listings;
create trigger listings_set_updated_at before update on public.listings
  for each row execute function public.set_updated_at();

-- Öffentlicher Bucket für Inseratsbilder (Format 3:2 empfohlen)
insert into storage.buckets (id, name, public)
values ('listing-images', 'listing-images', true)
on conflict (id) do nothing;
