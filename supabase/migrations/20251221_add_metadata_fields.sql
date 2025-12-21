-- Migration to add metadata fields to artworks
ALTER TABLE artworks 
ADD COLUMN IF NOT EXISTS medium TEXT,
ADD COLUMN IF NOT EXISTS dimensions TEXT,
ADD COLUMN IF NOT EXISTS location TEXT;
