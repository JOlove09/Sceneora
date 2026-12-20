-- Run once in Supabase SQL editor. Authentication uses Supabase email/password.
-- Every user-owned table has row-level security enabled. The browser never receives a service-role key.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Sceneora member' check (char_length(display_name) <= 60),
  bio text not null default '' check (char_length(bio) <= 500),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "Public profiles can be read" on public.profiles for select using (true);
create policy "Members can edit their profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create or replace function public.handle_new_sceneora_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), 'Sceneora member'), 60))
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_sceneora_auth_user_created on auth.users;
create trigger on_sceneora_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_sceneora_user();

create table if not exists public.library_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  media_type text not null check (media_type in ('movie','tv')),
  media_id bigint not null check (media_id > 0),
  title text not null check (char_length(title) between 1 and 240),
  poster_path text,
  release_year text,
  vote_average numeric(4,1),
  status text not null default 'watchlist' check (status in ('watchlist','watching','watched')),
  created_at timestamptz not null default now(),
  unique (user_id, media_type, media_id)
);
create index if not exists library_user_created on public.library_items(user_id, created_at desc);
alter table public.library_items enable row level security;
create policy "Read own library" on public.library_items for select to authenticated using (auth.uid() = user_id);
create policy "Add to own library" on public.library_items for insert to authenticated with check (auth.uid() = user_id);
create policy "Update own library" on public.library_items for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Delete own library" on public.library_items for delete to authenticated using (auth.uid() = user_id);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  media_type text not null check (media_type in ('movie','tv')),
  media_id bigint not null check (media_id > 0),
  media_title text not null check (char_length(media_title) between 1 and 240),
  rating integer not null check (rating between 1 and 10),
  body text not null check (char_length(body) between 1 and 1200),
  spoiler boolean not null default false,
  created_at timestamptz not null default now(),
  unique (user_id, media_type, media_id)
);
create index if not exists reviews_media_date on public.reviews(media_type, media_id, created_at desc);
alter table public.reviews enable row level security;
create policy "Public can read reviews" on public.reviews for select using (true);
create policy "Users can write own reviews" on public.reviews for insert to authenticated with check (auth.uid() = user_id);
create policy "Users can edit own reviews" on public.reviews for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users can delete own reviews" on public.reviews for delete to authenticated using (auth.uid() = user_id);

create table if not exists public.collections (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 name text not null check (char_length(name) between 1 and 80),
 description text not null default '' check (char_length(description) <= 250),
 is_public boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.collections enable row level security;
create policy "Visible collections" on public.collections for select using (is_public or auth.uid() = user_id);
create policy "Insert own collections" on public.collections for insert to authenticated with check (auth.uid() = user_id);
create policy "Update own collections" on public.collections for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Delete own collections" on public.collections for delete to authenticated using (auth.uid() = user_id);

create table if not exists public.collection_items (
 id uuid primary key default gen_random_uuid(),
 collection_id uuid not null references public.collections(id) on delete cascade,
 media_type text not null check (media_type in ('movie','tv')),
 media_id bigint not null check (media_id > 0),
 title text not null,
 poster_path text,
 created_at timestamptz not null default now(),
 unique (collection_id, media_type, media_id)
);
alter table public.collection_items enable row level security;
create policy "Read items in visible collections" on public.collection_items for select using (exists (select 1 from public.collections c where c.id = collection_id and (c.is_public or c.user_id = auth.uid())));
create policy "Add items to own collections" on public.collection_items for insert to authenticated with check (exists (select 1 from public.collections c where c.id = collection_id and c.user_id = auth.uid()));
create policy "Remove items from own collections" on public.collection_items for delete to authenticated using (exists (select 1 from public.collections c where c.id = collection_id and c.user_id = auth.uid()));

-- API grants (RLS policies still enforce access for all roles).
grant select on public.profiles, public.reviews, public.collections, public.collection_items to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.library_items, public.reviews, public.collections, public.collection_items to authenticated;

-- Episode-by-episode progress for signed-in TV fans.
create table if not exists public.episode_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tv_id bigint not null check (tv_id > 0),
  season_number integer not null check (season_number >= 0),
  episode_number integer not null check (episode_number > 0),
  watched_at timestamptz not null default now(),
  unique (user_id, tv_id, season_number, episode_number)
);
alter table public.episode_progress enable row level security;
create policy "Users can read own episode progress" on public.episode_progress for select to authenticated using (auth.uid() = user_id);
create policy "Users can mark own episodes" on public.episode_progress for insert to authenticated with check (auth.uid() = user_id);
create policy "Users can unmark own episodes" on public.episode_progress for delete to authenticated using (auth.uid() = user_id);
grant select, insert, delete on public.episode_progress to authenticated;
