import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getFeaturedArtworks, getArtists, getMovements, getArtworks } from "@/lib/api";

export const dynamic = 'force-dynamic';
import { Carousel } from "@/components/ui/carousel";
import { HeroCarousel } from "@/components/public/HeroCarousel";
import sharp from 'sharp';

async function filterLandscape(artworks: any[]) {
    const landscapes = [];
    for (const art of artworks) {
        if (landscapes.length >= 5) break;
        try {
            // Check if we already have dimensions in the DB
            if (art.dimensions && art.dimensions.includes('x')) {
                const parts = art.dimensions.match(/\d+/g);
                if (parts && parts.length >= 2) {
                    const w = parseInt(parts[0]);
                    const h = parseInt(parts[1]);
                    if (w > h) {
                        landscapes.push(art);
                        continue;
                    }
                }
            }

            // Fallback: Fetch metadata if URL is available
            if (art.image_url) {
                const res = await fetch(art.image_url);
                const buffer = await res.arrayBuffer();
                const metadata = await sharp(Buffer.from(buffer)).metadata();
                if ((metadata.width || 0) > (metadata.height || 0)) {
                    landscapes.push(art);
                }
            }
        } catch (e) {
            console.error("Filter landscape error:", e);
        }
    }
    return landscapes;
}

export const revalidate = 60; // Revalidate at most every 60 seconds

export default async function HomePage() {
  const featuredArtworks = await getFeaturedArtworks();
  const artists = await getArtists();
  const movements = await getMovements();
  const allArtworks = await getArtworks();
  
  // Get 5 recent landscapes for hero
  const landscapeArtworks = await filterLandscape(allArtworks.slice(0, 15));
  const heroArtworks = landscapeArtworks.length > 0 ? landscapeArtworks : featuredArtworks.slice(0, 1);

  return (
    <div>
      {/* Hero Section */}
      <HeroCarousel artworks={heroArtworks as any} />

      {/* Main Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-3 text-3xl font-serif">Explore the Collection</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Discover artists and the movements that shaped their work
            </p>
          </div>

          <div className="space-y-16">
            {/* Artists Carousel */}
            <Carousel title="Artists">
              {artists.slice(0, 8).map((artist: any) => (
                 <Link
                  key={artist.id}
                  href={`/artists/${artist.slug}`}
                  className="group/card relative h-64 overflow-hidden bg-neutral-100 block rounded-md"
                >
                  <Image
                    src={artist.image_url || "https://images.unsplash.com/photo-1758267928035-6716c00ff3c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfHx8fDE3NjU2MzI3MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"}
                    alt={artist.name}
                    fill
                    className="object-cover group-hover/card:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-lg font-serif font-medium">{artist.name}</h3>
                    <p className="text-sm text-neutral-300 line-clamp-1">{artist.bio}</p>
                  </div>
                </Link>
              ))}
            </Carousel>

            {/* Movements Carousel */}
            <Carousel title="Movements">
              {movements.slice(0, 8).map((movement: any) => (
                <Link
                  key={movement.id}
                  href={`/movements/${movement.slug}`}
                  className="group/card relative h-64 overflow-hidden bg-neutral-100 block rounded-md"
                >
                  <Image
                    src={movement.image_url || "https://images.unsplash.com/photo-1735605917461-4c1b77a6616f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBnYWxsZXJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY1NzA1NDMwfDA&ixlib=rb-4.1.0&q=80&w=1080"}
                    alt={movement.name}
                    fill
                    className="object-cover group-hover/card:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-lg font-serif font-medium">{movement.name}</h3>
                    <p className="text-sm text-neutral-300 line-clamp-1">{movement.description}</p>
                  </div>
                </Link>
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      {/* Featured Artworks Carousel */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="mb-2 text-3xl font-serif">Featured Artworks</h2>
              <p className="text-neutral-600">
                Highlights from our collection
              </p>
            </div>
            <Link
              href="/artists" // Corrected link as per previous correction
              className="text-neutral-600 hover:text-neutral-900 transition-colors inline-flex items-center space-x-2"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArtworks.map((artwork: any) => {
              const artist = artwork.artists; // Join result
              return (
                <Link
                  key={artwork.id}
                  href={`/${artist?.slug}/${artwork.slug}`}
                  className="group bg-white overflow-hidden hover:shadow-lg transition-shadow block"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-100 relative">
                    <Image
                      src={artwork.image}
                      alt={artwork.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-neutral-900 mb-1 font-medium text-lg font-serif">
                      {artwork.title}
                    </div>
                    <div className="text-sm text-neutral-600">
                      {artist?.name}, {artwork.year}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl text-neutral-900 mb-2 font-serif">{allArtworks.length}</div>
              <div className="text-neutral-600">Artworks</div>
            </div>
            <div>
              <div className="text-4xl text-neutral-900 mb-2 font-serif">{artists.length}</div>
              <div className="text-neutral-600">Artists</div>
            </div>
            <div>
              <div className="text-4xl text-neutral-900 mb-2 font-serif">{movements.length}</div>
              <div className="text-neutral-600">Movements</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
