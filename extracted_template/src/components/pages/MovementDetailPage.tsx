import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getMovementById, getArtworksByMovement, getArtistById } from '../../data/museumData';
import { getImage } from '../../utils/imageMapping';

export function MovementDetailPage() {
  const { id } = useParams<{ id: string }>();
  const movement = id ? getMovementById(id) : null;
  const artworks = id ? getArtworksByMovement(id) : [];

  if (!movement) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-2">Movement not found</h2>
          <Link to="/movements" className="text-neutral-600 hover:text-neutral-900">
            Return to Movements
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
            to="/movements"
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
          <div className="text-sm text-neutral-600 mb-3">
            {movement.period}
          </div>
          <h1 className="mb-6">{movement.name}</h1>
          
          <div className="prose prose-neutral max-w-none mb-8">
            <p className="text-neutral-700 leading-relaxed">
              {movement.description}
            </p>
          </div>

          {/* Key Characteristics */}
          <div>
            <h3 className="mb-4">Key Characteristics</h3>
            <ul className="space-y-2">
              {movement.keyCharacteristics.map((characteristic, index) => (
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
        <h2 className="mb-8">Artworks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {artworks.map(artwork => {
            const artist = getArtistById(artwork.artistId);
            return (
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
                    {artist?.name}, {artwork.year}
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
