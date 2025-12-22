import { getArtistBySlug, getArtworksByArtist } from '@/lib/api';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function ArtistDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const artist = await getArtistBySlug(decodedSlug);
  
  if (!artist) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-2 text-2xl font-serif">Artist not found</h2>
          <Link href="/artists" className="text-neutral-600 hover:text-neutral-900 underline">
            Return to Artists
          </Link>
        </div>
      </div>
    );
  }

  // We need artist ID to fetch artworks currently, or update API to fetch by slug.
  // Since we have artist object (with ID), we can use it.
  const artworks = await getArtworksByArtist(artist.id);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Back Button */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/artists"
            className="inline-flex items-center space-x-2 text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Artists</span>
          </Link>
        </div>
      </div>

      {/* Artist Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="aspect-[3/4] overflow-hidden bg-neutral-100 relative rounded-lg">
                <Image
                  src={artist.image}
                  alt={artist.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-2">
              <h1 className="mb-3 text-4xl font-serif">{artist.name}</h1>
              <div className="text-neutral-600 mb-6 font-medium">
                b. {artist.birth_year}{artist.death_year && ` - d. ${artist.death_year}`}
              </div>
              <div className="prose prose-neutral max-w-none">
                <p className="text-neutral-700 leading-relaxed text-lg">
                  {artist.bio}
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-neutral-200">
                <div className="text-sm text-neutral-600">
                  {artworks.length} artwork{artworks.length !== 1 ? 's' : ''} in collection
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Artworks */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="mb-8 text-2xl font-serif">Artworks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {artworks.map(artwork => (
            <Link
              key={artwork.id}
              href={`/${artist.slug}/${artwork.slug}`}
              className="group bg-white overflow-hidden hover:shadow-lg transition-shadow rounded-lg block"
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
                <div className="text-neutral-900 mb-1 font-serif text-lg">
                  {artwork.title}
                </div>
                <div className="text-sm text-neutral-600">
                  {artwork.year} • {artwork.medium}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
