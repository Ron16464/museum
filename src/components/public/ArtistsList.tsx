"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Grid, List } from 'lucide-react';
import { Artist } from '@/lib/api';

type ViewMode = 'grid' | 'list';
type SortOption = 'name' | 'year';

export function ArtistsList({ initialArtists }: { initialArtists: Artist[] }) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('name');

  const sortedArtists = [...initialArtists].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else {
      return (a.birth_year || 0) - (b.birth_year || 0);
    }
  });

  return (
    <>
      {/* Controls */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <label className="text-sm text-neutral-600 font-medium">
                Sort by:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="border border-neutral-300 px-3 py-2 text-sm bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900"
              >
                <option value="name">Name</option>
                <option value="year">Birth Year</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md ${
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
                className={`p-2 rounded-md ${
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
                href={`/artists/${artist.slug}`}
                className="group/card relative h-64 overflow-hidden bg-neutral-100 block rounded-md shadow-sm"
              >
                <Image
                  src={artist.image}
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
          </div>
        ) : (
          <div className="space-y-4">
            {sortedArtists.map(artist => (
              <Link
                key={artist.id}
                href={`/artists/${artist.slug}`}
                className="group bg-white p-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 hover:shadow-lg transition-shadow rounded-lg"
              >
                <div className="w-full sm:w-32 h-32 flex-shrink-0 overflow-hidden bg-neutral-100 relative rounded-md">
                   <Image
                    src={artist.image}
                    alt={artist.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-neutral-900 mb-1 font-serif text-xl">
                    {artist.name}
                  </div>
                  <div className="text-sm text-neutral-600 mb-3">
                    {artist.birth_year}{artist.death_year && ` - ${artist.death_year}`} • {artist.artwork_ids?.length || 0} artwork{artist.artwork_ids?.length !== 1 ? 's' : ''}
                  </div>
                  <p className="text-neutral-600 line-clamp-2 leading-relaxed">
                    {artist.bio}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
