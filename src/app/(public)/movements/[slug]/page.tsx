import { getMovementBySlug, getArtworksByMovement } from '@/lib/api';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function MovementDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const movement = await getMovementBySlug(decodedSlug);
  
  if (!movement) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-2 text-2xl font-serif">Movement not found</h2>
          <Link href="/movements" className="text-neutral-600 hover:text-neutral-900 underline">
            Return to Movements
          </Link>
        </div>
      </div>
    );
  }

  const artworks = await getArtworksByMovement(movement.id);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Back Button */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/movements"
            className="inline-flex items-center space-x-2 text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Movements</span>
          </Link>
        </div>
      </div>

      {/* Movement Header */}
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-sm text-neutral-600 mb-3 font-medium uppercase tracking-wider">
            {movement.period}
          </div>
          <h1 className="mb-6 text-4xl font-serif">{movement.name}</h1>
          
          <div className="prose prose-neutral max-w-none mb-8">
            <p className="text-neutral-700 leading-relaxed text-lg">
              {movement.description}
            </p>
          </div>

          {/* Key Characteristics */}
          <div>
            <h3 className="mb-4 text-xl font-medium">Key Characteristics</h3>
            <ul className="space-y-2">
              {movement.keyCharacteristics?.map((characteristic, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-2 h-2 bg-neutral-900 rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span className="text-neutral-700">{characteristic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-8 border-t border-neutral-200">
            <div className="text-sm text-neutral-600">
              {artworks.length} artwork{artworks.length !== 1 ? 's' : ''} in collection
            </div>
          </div>
        </div>
      </div>

      {/* Artworks */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="mb-8 text-2xl font-serif">Artworks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {artworks.map(artwork => {
            const artistName = artwork.artists?.name || "Unknown Artist";
            const artistSlug = artwork.artists?.slug || '#';
            
            return (
              <Link
                key={artwork.id}
                href={`/${artistSlug}/${artwork.slug}`}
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
                    {artistName}, {artwork.year}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
