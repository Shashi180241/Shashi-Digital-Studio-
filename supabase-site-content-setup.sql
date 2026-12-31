-- Shashi Digital Studio: editable homepage content
create table if not exists public.site_content (
  id integer primary key check (id = 1),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content" on public.site_content for select using (true);
drop policy if exists "Owner can insert site content" on public.site_content;
create policy "Owner can insert site content" on public.site_content for insert to authenticated with check ((auth.jwt() ->> 'email') = 'shashindarkethavath6@gmail.com');
drop policy if exists "Owner can update site content" on public.site_content;
create policy "Owner can update site content" on public.site_content for update to authenticated using ((auth.jwt() ->> 'email') = 'shashindarkethavath6@gmail.com') with check ((auth.jwt() ->> 'email') = 'shashindarkethavath6@gmail.com');
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;
insert into public.site_content (id, content) values (1, jsonb_build_object(
 'owner_name','Shashindar Kethavath',
 'owner_role','Founder & Owner · Photographer',
 'profile_bio','Photographer and visual storyteller at Shashi Digital Studio.',
 'profile_image','',
 'hero_heading','Every moment. Forever.',
 'hero_intro','Capturing your beautiful moments with creativity, care and timeless storytelling.',
 'about_heading','Meet the photographer',
 'about_text','Every photograph holds a feeling, a memory and a story worth keeping. My goal is to capture your moments naturally and beautifully.',
 'tagline','Capturing Moments, Creating Memories.',
 'accent_color','#e8a0b8'
)) on conflict (id) do nothing;
