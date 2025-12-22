import { getArtists } from '@/lib/api';
import { ArtistsList } from '@/components/public/ArtistsList';

export const dynamic = 'force-dynamic';

export default async function ArtistsPage() {
  const artists = await getArtists();

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="mb-3 text-4xl font-serif text-neutral-900">Artists</h1>
          <p className="text-neutral-600 max-w-2xl text-lg">
            Explore the talented artists who have shaped Minnesota's visual arts landscape
          </p>
        </div>
      </div>

      <ArtistsList initialArtists={artists} />
    </div>
  );
}
