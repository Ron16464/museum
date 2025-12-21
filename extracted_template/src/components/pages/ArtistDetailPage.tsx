import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getArtistById, getArtworksByArtist } from '../../data/museumData';
import { getImage } from '../../utils/imageMapping';

export function ArtistDetailPage() {
  const { id } = useParams<{ id: string }>();
  const artist = id ? getArtistById(id) : null;
  const artworks = id ? getArtworksByArtist(id) : [];

  if (!artist) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-2">Artist not found</h2>
          <Link to="/artists" className="text-neutral-600 hover:text-neutral-900">
            Return to Artists
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Back Button */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/artists"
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
              <div className="aspect-[3/4] overflow-hidden bg-neutral-100">
                <img
                  src={getImage(artist.image)}
                  alt={artist.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-2">
              <h1 className="mb-3">{artist.name}</h1>
              <div className="text-neutral-600 mb-6">
                b. {artist.birthYear}{artist.deathYear && ` - d. ${artist.deathYear}`}
              </div>
              <div className="prose prose-neutral max-w-none">
                <p className="text-neutral-700 leading-relaxed">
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
        <h2 className="mb-8">Artworks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {artworks.map(artwork => (
            <Link
              key={artwork.id}
              to={`/artwork/${artwork.id}`}
              className="group bg-white overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                <img
                  src={getImage(artwork.image)}
                  alt={artwork.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="text-neutral-900 mb-1">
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
