-- Create site_settings table
create table if not exists site_settings (
  id int primary key default 1,
  hero_title text not null default 'Experience Art',
  hero_description text not null default 'Journey through eras and movements. A digital sanctuary for the world''s most compelling works, curated by intelligence.',
  contact_email text not null default 'info@museumproject.com',
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint single_row check (id = 1)
);

-- Insert default row if not exists
insert into site_settings (id, hero_title, hero_description, contact_email)
values (1, 'Experience Art', 'Journey through eras and movements. A digital sanctuary for the world''s most compelling works, curated by intelligence.', 'info@museumproject.com')
on conflict (id) do nothing;

-- Add fields to artists
alter table artists add column if not exists seo_title text;
alter table artists add column if not exists seo_description text;
alter table artists add column if not exists image_url text;

-- Add fields to movements
alter table movements add column if not exists seo_title text;
alter table movements add column if not exists seo_description text;
alter table movements add column if not exists image_url text;
