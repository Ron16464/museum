import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, X, ZoomIn } from 'lucide-react';
import { getArtworkById, getArtistById, getMovementById, getRelatedArtworks } from '../../data/museumData';
import { getImage } from '../../utils/imageMapping';

export function ArtworkDetailPage() {
  const { id } = useParams<{ id: string }>();
  const artwork = id ? getArtworkById(id) : null;
  const artist = artwork ? getArtistById(artwork.artistId) : null;
  const movement = artwork ? getMovementById(artwork.movementId) : null;
  const relatedArtworks = id ? getRelatedArtworks(id) : [];

  const [isZoomed, setIsZoomed] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  if (!artwork || !artist || !movement) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-2">Artwork not found</h2>
          <Link to="/" className="text-neutral-600 hover:text-neutral-900">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `${artwork.title} by ${artist.name}`;
    
    switch (platform) {
      case 'copy':
        navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
    }
    setShowShareMenu(false);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Back Button */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to={`/artists/${artist.id}`}
            className="inline-flex items-center space-x-2 text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {artist.name}</span>
          </Link>
        </div>
      </div>

      {/* Artwork Detail */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div>
              <div className="relative bg-neutral-100 aspect-[4/3] group">
                <img
                  src={getImage(artwork.image)}
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setIsZoomed(true)}
                  className="absolute bottom-4 right-4 bg-white/90 hover:bg-white p-3 shadow-lg transition-colors"
                  aria-label="Zoom image"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="mb-6">
                <h1 className="mb-3">{artwork.title}</h1>
                <Link
                  to={`/artists/${artist.id}`}
                  className="text-neutral-900 hover:text-neutral-700 transition-colors inline-block mb-2"
                >
                  {artist.name}
                </Link>
                <div className="text-neutral-600">{artwork.year}</div>
              </div>

              {/* Details */}
              <div className="space-y-4 pb-6 border-b border-neutral-200">
                <div>
                  <div className="text-sm text-neutral-600 mb-1">Medium</div>
                  <div className="text-neutral-900">{artwork.medium}</div>
                </div>
                <div>
                  <div className="text-sm text-neutral-600 mb-1">Dimensions</div>
                  <div className="text-neutral-900">{artwork.dimensions}</div>
                </div>
                <div>
                  <div className="text-sm text-neutral-600 mb-1">Movement</div>
                  <Link
                    to={`/movements/${movement.id}`}
                    className="text-neutral-900 hover:text-neutral-700 transition-colors"
                  >
                    {movement.name}
                  </Link>
                </div>
              </div>

              {/* Description */}
              <div className="py-6 border-b border-neutral-200">
                <h3 className="mb-3">About this work</h3>
                <p className="text-neutral-700 leading-relaxed">
                  {artwork.description}
                </p>
              </div>

              {/* Share */}
              <div className="pt-6 relative">
                <button
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="inline-flex items-center space-x-2 text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>

                {showShareMenu && (
                  <div className="absolute left-0 mt-2 bg-white border border-neutral-200 shadow-lg p-2 space-y-1 z-10">
                    <button
                      onClick={() => handleShare('copy')}
                      className="block w-full text-left px-4 py-2 hover:bg-neutral-50 transition-colors"
                    >
                      Copy Link
                    </button>
                    <button
                      onClick={() => handleShare('twitter')}
                      className="block w-full text-left px-4 py-2 hover:bg-neutral-50 transition-colors"
                    >
                      Share on Twitter
                    </button>
                    <button
                      onClick={() => handleShare('facebook')}
                      className="block w-full text-left px-4 py-2 hover:bg-neutral-50 transition-colors"
                    >
                      Share on Facebook
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Artworks */}
      {relatedArtworks.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="mb-8">Related Artworks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedArtworks.map(relatedArtwork => {
              const relatedArtist = getArtistById(relatedArtwork.artistId);
              return (
                <Link
                  key={relatedArtwork.id}
                  to={`/artwork/${relatedArtwork.id}`}
                  className="group bg-white overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                    <img
                      src={getImage(relatedArtwork.image)}
                      alt={relatedArtwork.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-neutral-900 mb-1">
                      {relatedArtwork.title}
                    </div>
                    <div className="text-sm text-neutral-600">
                      {relatedArtist?.name}, {relatedArtwork.year}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Zoom Modal */}
      {isZoomed && (
        <div
          className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <button
            onClick={() => setIsZoomed(false)}
            className="absolute top-4 right-4 text-white hover:text-neutral-300 transition-colors"
            aria-label="Close zoom"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={getImage(artwork.image)}
            alt={artwork.title}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
