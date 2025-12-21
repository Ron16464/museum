import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Grid, List } from 'lucide-react';
import { artists } from '../../data/museumData';
import { getImage } from '../../utils/imageMapping';

type ViewMode = 'grid' | 'list';
type SortOption = 'name' | 'year';

export function ArtistsPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('name');

  const sortedArtists = [...artists].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else {
      return a.birthYear - b.birthYear;
    }
  });

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="mb-3">Artists</h1>
          <p className="text-neutral-600 max-w-2xl">
            Explore the talented artists who have shaped Minnesota's visual arts landscape
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <label className="text-sm text-neutral-600">
                Sort by:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="border border-neutral-300 px-3 py-2 text-sm bg-white"
              >
                <option value="name">Name</option>
                <option value="year">Birth Year</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${
                  viewMode === 'grid'
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                } transition-colors`}
                aria-label="Grid view"
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${
                  viewMode === 'list'
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                } transition-colors`}
                aria-label="List view"
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Artists Grid/List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedArtists.map(artist => (
              <Link
                key={artist.id}
                to={`/artists/${artist.id}`}
                className="group bg-white overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-[3/4] overflow-hidden bg-neutral-100">
                  <img
                    src={getImage(artist.image)}
                    alt={artist.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="text-neutral-900 mb-1">
                    {artist.name}
                  </div>
                  <div className="text-sm text-neutral-600">
                    b. {artist.birthYear}{artist.deathYear && ` - ${artist.deathYear}`}
                  </div>
                  <div className="text-sm text-neutral-500 mt-2 line-clamp-2">
                    {artist.bio}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedArtists.map(artist => (
              <Link
                key={artist.id}
                to={`/artists/${artist.id}`}
                className="group bg-white p-6 flex space-x-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-32 h-32 flex-shrink-0 overflow-hidden bg-neutral-100">
                  <img
                    src={getImage(artist.image)}
                    alt={artist.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-neutral-900 mb-1">
                    {artist.name}
                  </div>
                  <div className="text-sm text-neutral-600 mb-3">
                    b. {artist.birthYear}{artist.deathYear && ` - ${artist.deathYear}`} • {artist.artworkIds.length} artwork{artist.artworkIds.length !== 1 ? 's' : ''}
                  </div>
                  <p className="text-neutral-600 line-clamp-2">
                    {artist.bio}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
