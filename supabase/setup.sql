-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create Custom Types (Enums)
create type public.app_role as enum ('SUPER_ADMIN', 'BRAND_OWNER', 'TEAM_MEMBER');

-- 1. Profiles Table (Extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text not null,
  full_name text,
  is_super_admin boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table public.profiles enable row level security;

-- 2. Brands Table
create table public.brands (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  niche text,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table public.brands enable row level security;

-- 3. Brand Members Table (Links Users to Brands with Roles)
create table public.brand_members (
  id uuid default uuid_generate_v4() primary key,
  brand_id uuid references public.brands on delete cascade not null,
  user_id uuid references public.profiles on delete cascade not null,
  role public.app_role default 'TEAM_MEMBER' not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(brand_id, user_id)
);
alter table public.brand_members enable row level security;

-- 4. Brand Brain (AI Context)
create table public.brand_brain (
  id uuid default uuid_generate_v4() primary key,
  brand_id uuid references public.brands on delete cascade not null unique,
  target_audience text,
  brand_voice text,
  visual_style text,
  color_palette jsonb,
  typography jsonb,
  values text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table public.brand_brain enable row level security;

-- RLS POLICIES

-- Profiles: Users can read their own profile. Super admins can read all.
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Super admins can view all profiles" on profiles for select using (
  exists (select 1 from profiles where id = auth.uid() and is_super_admin = true)
);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- Brands: Users can view brands they are members of. Super admins can view all.
create policy "Users can view their brands" on brands for select using (
  exists (select 1 from brand_members where brand_id = brands.id and user_id = auth.uid()) OR
  exists (select 1 from profiles where id = auth.uid() and is_super_admin = true)
);

-- Brand Members: Users can view members of their brands.
create policy "Users can view members of their brands" on brand_members for select using (
  exists (select 1 from brand_members bm where bm.brand_id = brand_members.brand_id and bm.user_id = auth.uid()) OR
  exists (select 1 from profiles where id = auth.uid() and is_super_admin = true)
);

-- Brand Brain: Users can view/update brain of their brands.
create policy "Users can view brand brain" on brand_brain for select using (
  exists (select 1 from brand_members where brand_id = brand_brain.brand_id and user_id = auth.uid()) OR
  exists (select 1 from profiles where id = auth.uid() and is_super_admin = true)
);

-- Trigger to automatically create a profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, is_super_admin)
  values (
    new.id, 
    new.email, 
    new.raw_user_meta_data->>'full_name',
    case when new.email = 'contato@ohmydogloja.com' then true else false end
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
