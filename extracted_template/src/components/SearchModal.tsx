import { useState, useEffect } from 'react';
import { X, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { searchArtworks, getArtistById, getMovementById } from '../data/museumData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim()) {
      const artworkResults = searchArtworks(query);
      setResults(artworkResults);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleResultClick = (artworkId: string) => {
    navigate(`/artwork/${artworkId}`);
    onClose();
    setQuery('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20">
      <div className="bg-white w-full max-w-2xl mx-4 rounded-lg shadow-2xl max-h-[80vh] flex flex-col">
        {/* Search Input */}
        <div className="p-4 border-b border-neutral-200">
          <div className="flex items-center space-x-3">
            <Search className="w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search artworks, artists, movements..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 outline-none bg-transparent"
              autoFocus
            />
            <button
              onClick={onClose}
              className="p-1 hover:bg-neutral-100 rounded transition-colors"
            >
              <X className="w-5 h-5 text-neutral-600" />
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4">
          {query.trim() === '' ? (
            <p className="text-neutral-400 text-center py-8">
              Start typing to search...
            </p>
          ) : results.length === 0 ? (
            <p className="text-neutral-400 text-center py-8">
              No results found for "{query}"
            </p>
          ) : (
            <div className="space-y-2">
              {results.map((artwork) => {
                const artist = getArtistById(artwork.artistId);
                const movement = getMovementById(artwork.movementId);
                return (
                  <button
                    key={artwork.id}
                    onClick={() => handleResultClick(artwork.id)}
                    className="w-full text-left p-3 hover:bg-neutral-50 rounded-lg transition-colors group"
                  >
                    <div className="text-neutral-900 group-hover:text-neutral-900">
                      {artwork.title}
                    </div>
                    <div className="text-sm text-neutral-600 mt-1">
                      {artist?.name} • {artwork.year} • {movement?.name}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
