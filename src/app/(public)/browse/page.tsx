import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { GalleryGrid } from "@/components/public/GalleryGrid";

export const dynamic = 'force-dynamic';

export default async function BrowsePage() {
  const supabase = getSupabaseAdmin();
  const { data: artworks } = await supabase
    .from("artworks")
    .select("id, title, image_url, description, movements(name), artists(name)");

  const { data: movements } = await supabase
    .from("movements")
    .select("id, name");

  const { data: artists } = await supabase
    .from("artists")
    .select("id, name");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Art Gallery</h1>
        <div className="flex justify-center items-center space-x-2 text-muted-foreground">
          <a href="/" className="hover:text-foreground">Home</a>
          <span>/</span>
          <span>Gallery</span>
        </div>
      </div>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-semibold mb-2">Our Exhibition Gallery</h2>
        <p className="text-muted-foreground">Explore our vast collection of masterpieces from around the world.</p>
      </div>
      
      <GalleryGrid 
        artworks={artworks || []} 
        movements={movements || []} 
        artists={artists || []} 
      />
    </div>
  );
}
