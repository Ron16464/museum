import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { getImage } from '@/lib/imageMapping';

export type Artist = {
  id: string;
  name: string;
  slug: string; // Added
  bio: string;
  birth_year: number;
  death_year?: number;
  image_url: string;
  artwork_ids: string[];
  seo_title?: string;
  seo_description?: string;
  // Mapped props
  image: string;
  birthYear: number;
  deathYear?: number;
  artworkIds: string[];
};

export type Movement = {
  id: string;
  name: string;
  slug: string; // Added
  description: string;
  period: string;
  start_year: number;
  end_year?: number;
  image_url?: string;
  key_characteristics: string[];
  artwork_ids: string[];
  seo_title?: string;
  seo_description?: string;
  // Mapped props
  image: string;
  startYear: number;
  endYear?: number;
  keyCharacteristics: string[];
  artworkIds: string[];
};

export type Artwork = {
  id: string;
  title: string;
  slug: string; // Added
  description: string;
  year: number;
  medium: string;
  dimensions: string;
  location: string;
  image_url: string;
  artist_id: string;
  movement_id: string;
  featured: boolean;
  seo_title?: string;
  seo_description?: string;
  // Joins
  artists?: { name: string; slug: string }; // Updated
  movements?: { name: string; slug: string }; // Updated
  // Mapped props
  image: string;
  artistId: string;
  movementId: string;
};

// Helper: Resolve image (DB or Fallback)
function resolveImage(dbUrl: string | null | undefined, fallbackKey: string): string {
  if (dbUrl && dbUrl.trim() !== '') return dbUrl;
  return getImage(fallbackKey);
}

// --- Artists ---

export async function getArtists(): Promise<Artist[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('artists')
    .select(`
      *,
      artworks (id)
    `)
    .order('name');

  if (error) {
    console.error('Error fetching artists:', error);
    return [];
  }

  return data.map((item: any) => ({
    ...item,
    image: resolveImage(item.image_url, 'artist-abstract'), // "image" prop for compat, but use "image_url" in types ideally
    // legacy compat mapping if needed by components, but we should switch to snake_case
    birthYear: item.birth_year,
    deathYear: item.death_year,
    artworkIds: item.artworks?.map((a: any) => a.id) || []
  }));
}

export async function getArtist(id: string): Promise<Artist | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('artists')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return null;

  return {
    ...data,
    image: resolveImage(data.image_url, 'artist-abstract'),
    birthYear: data.birth_year,
    deathYear: data.death_year,
  };
}

// --- Movements ---

export async function getMovements(): Promise<Movement[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('movements')
    .select(`
      *,
      artworks (id)
    `)
    .order('name'); // Changed from start_year to name as start_year doesn't exist

  if (error) {
    console.error('Error fetching movements:', error);
    return [];
  }
  
  return data.map((item: any) => ({
    ...item,
    image: resolveImage(item.image_url, 'gallery'),
    // Provide defaults for missing columns
    startYear: item.start_year || 0,
    endYear: item.end_year,
    period: item.period || 'Unknown Period',
    keyCharacteristics: Array.isArray(item.key_characteristics) ? item.key_characteristics : [],
    artworkIds: item.artworks?.map((a: any) => a.id) || []
  }));
}

export async function getMovement(id: string): Promise<Movement | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('movements')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return null;

  return {
    ...data,
    image: resolveImage(data.image_url, 'gallery'),
    startYear: data.start_year || 0,
    endYear: data.end_year,
    period: data.period || 'Unknown Period',
    keyCharacteristics: Array.isArray(data.key_characteristics) ? data.key_characteristics : [],
  };
}

// --- Artworks ---

export async function getArtworks(): Promise<Artwork[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('artworks')
    .select(`
      *,
      artists (name, slug),
      movements (name, slug)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching artworks:', error);
    return [];
  }

  return data.map((item: any) => ({
    ...item,
    image: resolveImage(item.image_url, 'abstract-winter'),
    artistId: item.artist_id,
    movementId: item.movement_id,
  }));
}

export async function getFeaturedArtworks(): Promise<Artwork[]> {
  const supabase = getSupabaseAdmin();
  // Logic: either explicitly featured or just latest
  const { data, error } = await supabase
    .from('artworks')
    .select(`
      *,
      artists (name, slug),
      movements (name, slug)
    `)
    .eq('featured', true)
    .limit(10);
    
    // If no featured, fallback to latest
    if (!data || data.length === 0) {
        return getArtworks().then(res => res.slice(0, 3));
    }

  return data.map((item: any) => ({
    ...item,
    image: resolveImage(item.image_url, 'abstract-winter'),
    artistId: item.artist_id,
    movementId: item.movement_id,
  }));
}

export async function getArtwork(id: string): Promise<Artwork | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('artworks')
    .select(`
      *,
      artists (name, slug),
      movements (name, slug)
    `)
    .eq('id', id)
    .single();

  if (error) return null;

  return {
    ...data,
    image: resolveImage(data.image_url, 'abstract-winter'),
    artistId: data.artist_id,
    movementId: data.movement_id,
  };
}

export async function getArtworksByArtist(artistId: string): Promise<Artwork[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('artworks')
    .select(`
      *,
      artists (name, slug),
      movements (name, slug)
    `)
    .eq('artist_id', artistId);

  if (error) return [];

  return data.map((item: any) => ({
    ...item,
    image: resolveImage(item.image_url, 'abstract-winter'),
    artistId: item.artist_id,
    movementId: item.movement_id,
  }));
}

export async function getArtworksByMovement(movementId: string): Promise<Artwork[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('artworks')
    .select(`
      *,
      artists (name, slug),
      movements (name, slug)
    `)
    .eq('movement_id', movementId);

  if (error) return [];

  return data.map((item: any) => ({
    ...item,
    image: resolveImage(item.image_url, 'abstract-winter'),
    artistId: item.artist_id,
    movementId: item.movement_id,
  }));
}

// --- Slugs ---

export async function getArtistBySlug(slug: string): Promise<Artist | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('artists')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) return null;

  return {
    ...data,
    image: resolveImage(data.image_url, 'artist-abstract'),
    birthYear: data.birth_year,
    deathYear: data.death_year,
  };
}

export async function getMovementBySlug(slug: string): Promise<Movement | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('movements')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) return null;

  return {
    ...data,
    image: resolveImage(data.image_url, 'gallery'),
    startYear: data.start_year || 0,
    endYear: data.end_year,
    period: data.period || 'Unknown Period',
    keyCharacteristics: Array.isArray(data.key_characteristics) ? data.key_characteristics : [],
  };
}

export async function getArtworkBySlug(slug: string): Promise<Artwork | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('artworks')
    .select(`
      *,
      artists (name, slug),
      movements (name, slug)
    `)
    .eq('slug', slug)
    .single();

  if (error) return null;

  return {
    ...data,
    image: resolveImage(data.image_url, 'abstract-winter'),
    artistId: data.artist_id,
    movementId: data.movement_id,
  };
}

export const getRelatedArtworks = async (artworkId: string, limit: number = 3): Promise<Artwork[]> => {
    const supabase = getSupabaseAdmin();
    const artwork = await getArtwork(artworkId);
    if (!artwork) return [];
    
    // Simple logic: same movement
    const { data, error } = await supabase
    .from('artworks')
    .select(`
      *,
      artists (name),
      movements (name)
    `)
    .eq('movement_id', artwork.movement_id)
    .neq('id', artworkId)
    .limit(limit);

  if (error) return [];

  return data.map((item: any) => ({
    ...item,
    image: resolveImage(item.image_url, 'abstract-winter'),
    artistId: item.artist_id,
    movementId: item.movement_id,
  }));
}
