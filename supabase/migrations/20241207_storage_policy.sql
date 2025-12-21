-- Create a new storage bucket for artworks
insert into storage.buckets (id, name, public)
values ('artworks', 'artworks', true)
on conflict (id) do nothing;

-- Set up security policies for the 'artworks' bucket

-- 1. Allow public access to view files (SELECT)
create policy "Public Access"
on storage.objects for select
using ( bucket_id = 'artworks' );

-- 2. Allow authenticated users (and service role) to upload files (INSERT)
-- Using 'true' for simplicity in this local setup, or could restrict to authenticated.
-- Since the API uses the Service Role key, it bypasses RLS anyway, but it's good practice to have a policy.
create policy "Allow Uploads"
on storage.objects for insert
with check ( bucket_id = 'artworks' );

-- 3. Allow updates (if needed)
create policy "Allow Updates"
on storage.objects for update
with check ( bucket_id = 'artworks' );
