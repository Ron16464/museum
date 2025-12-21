-- Add slug columns
ALTER TABLE artists ADD COLUMN IF NOT EXISTS slug text;
ALTER TABLE movements ADD COLUMN IF NOT EXISTS slug text;
ALTER TABLE artworks ADD COLUMN IF NOT EXISTS slug text;

-- Add index for performance
CREATE INDEX IF NOT EXISTS idx_artists_slug ON artists(slug);
CREATE INDEX IF NOT EXISTS idx_movements_slug ON movements(slug);
CREATE INDEX IF NOT EXISTS idx_artworks_slug ON artworks(slug);

-- Make unique (optional, but good for robust URL routing) but only after population
-- ALTER TABLE artists ADD CONSTRAINT artists_slug_key UNIQUE (slug);
-- ALTER TABLE movements ADD CONSTRAINT movements_slug_key UNIQUE (slug);
-- ALTER TABLE artworks ADD CONSTRAINT artworks_slug_key UNIQUE (slug);
