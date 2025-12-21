import { useState } from 'react';
import { Link } from 'react-router-dom';
import { movements } from '../../data/museumData';

export function MovementsPage() {
  const [sortBy, setSortBy] = useState<'name' | 'year'>('year');

  const sortedMovements = [...movements].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else {
      return a.startYear - b.startYear;
    }
  });

  // Create timeline data
  const timelineYears = sortedMovements.map(m => m.startYear);
  const minYear = Math.min(...timelineYears);
  const maxYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="mb-3">Movements</h1>
          <p className="text-neutral-600 max-w-2xl">
            Explore the artistic movements that have shaped Minnesota's visual arts over the decades
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <label className="text-sm text-neutral-600">
              Sort by:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'year')}
              className="border border-neutral-300 px-3 py-2 text-sm bg-white"
            >
              <option value="year">Time Period</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
      </div>

      {/* Timeline View */}
      {sortBy === 'year' && (
        <div className="bg-white py-12 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8">Timeline</h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-neutral-200" />

              {/* Timeline items */}
              <div className="space-y-12">
                {sortedMovements.map((movement, index) => (
                  <div
                    key={movement.id}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    } flex-col`}
                  >
                    {/* Dot */}
                    <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-neutral-900 rounded-full -ml-[7px] md:-ml-2 z-10" />

                    {/* Content */}
                    <div
                      className={`w-full md:w-1/2 ${
                        index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                      } pl-8 md:pl-0`}
                    >
                      <Link
                        to={`/movements/${movement.id}`}
                        className="block bg-neutral-50 p-6 hover:bg-neutral-100 transition-colors"
                      >
                        <div className="text-sm text-neutral-600 mb-2">
                          {movement.period}
                        </div>
                        <h3 className="mb-3">{movement.name}</h3>
                        <p className="text-neutral-600 line-clamp-2">
                          {movement.description}
                        </p>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* List View */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sortedMovements.map(movement => (
            <Link
              key={movement.id}
              to={`/movements/${movement.id}`}
              className="group bg-white p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-sm text-neutral-600 mb-2">
                {movement.period}
              </div>
              <h3 className="mb-3">{movement.name}</h3>
              <p className="text-neutral-600 mb-4 line-clamp-3">
                {movement.description}
              </p>
              <div className="text-sm text-neutral-500">
                {movement.artworkIds.length} artwork{movement.artworkIds.length !== 1 ? 's' : ''}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
