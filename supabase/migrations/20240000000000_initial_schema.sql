-- Create tables for the Museum Project

create table if not exists movements (
  id uuid default gen_random_uuid() primary key,
  name text not null unique,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists artists (
  id uuid default gen_random_uuid() primary key,
  name text not null unique,
  bio text,
  birth_year int,
  death_year int,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists artworks (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text, -- "generic educational description"
  year int,
  artist_id uuid references artists(id) on delete set null,
  movement_id uuid references movements(id) on delete set null,
  image_url text, -- Supabase Storage URL
  raw_analysis jsonb, -- Store full Gemini response for debug
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Indexes for performance
create index if not exists artworks_artist_id_idx on artworks(artist_id);
create index if not exists artworks_movement_id_idx on artworks(movement_id);
