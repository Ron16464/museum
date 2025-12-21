import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getImage } from "@/lib/imageMapping";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");

  if (!query) {
    return NextResponse.json({ artworks: [], artists: [] });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  try {
    const [artworksResult, artistsResult] = await Promise.all([
      supabase
        .from("artworks")
        .select("*, artists(name, slug)")
        .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
        .limit(20),
      supabase
        .from("artists")
        .select("*")
        .or(`name.ilike.%${query}%,bio.ilike.%${query}%`)
        .limit(20),
    ]);

    if (artworksResult.error) throw artworksResult.error;
    if (artistsResult.error) throw artistsResult.error;

    const resolvedArtworks = artworksResult.data?.map(art => ({
      ...art,
      image_url: art.image_url || getImage('gallery')
    })) || [];

    const resolvedArtists = artistsResult.data?.map(artist => ({
      ...artist,
      image_url: artist.image_url || getImage('artist-abstract')
    })) || [];

    return NextResponse.json({
      artworks: resolvedArtworks,
      artists: resolvedArtists,
    });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Failed to perform search" },
      { status: 500 }
    );
  }
}
