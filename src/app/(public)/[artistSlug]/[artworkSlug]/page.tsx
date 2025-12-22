import { getArtworkBySlug, getArtist, getMovement, getRelatedArtworks } from '@/lib/api';
import Link from 'next/link';
import Image from 'next/image';
// import { ArrowLeft, Share2, X, ZoomIn } from 'lucide-react'; // Removing client-side icons/interactions for now or moving to client component
import { ArrowLeft } from 'lucide-react';
import { ArtworkDetailClient } from '@/components/public/ArtworkDetailClient';

export const dynamic = 'force-dynamic';

export default async function ArtworkDetailPage({ params }: { params: Promise<{ artistSlug: string, artworkSlug: string }> }) {
  const { artistSlug, artworkSlug } = await params;
  const decodedArtworkSlug = decodeURIComponent(artworkSlug);
  const artwork = await getArtworkBySlug(decodedArtworkSlug);
  
  if (!artwork) {
     return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-2 text-2xl font-serif">Artwork not found</h2>
          <Link href="/" className="text-neutral-600 hover:text-neutral-900 underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const artist = await getArtist(artwork.artist_id);
  const movement = await getMovement(artwork.movement_id);
  const relatedArtworks = await getRelatedArtworks(artwork.id);

  if (!artist || !movement) {
     return null; 
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Back Button */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href={`/artists/${artist.slug}`}
            className="inline-flex items-center space-x-2 text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {artist.name}</span>
          </Link>
        </div>
      </div>

      <ArtworkDetailClient 
        artwork={artwork} 
        artist={artist} 
        movement={movement} 
        relatedArtworks={relatedArtworks} 
      />
    </div>
  );
}
