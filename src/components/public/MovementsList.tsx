"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Movement } from '@/lib/api';

export function MovementsList({ initialMovements }: { initialMovements: Movement[] }) {
  const [sortBy, setSortBy] = useState<'name' | 'year'>('name');

  const sortedMovements = [...initialMovements].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else {
      return (a.start_year || 0) - (b.start_year || 0);
    }
  });

  return (
    <>
      {/* Controls */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <label className="text-sm text-neutral-600 font-medium">
              Sort by:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'year')}
              className="border border-neutral-300 px-3 py-2 text-sm bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900"
            >
              <option value="name">Name</option>
              <option value="year">Time Period</option>
            </select>
          </div>
        </div>
      </div>

      {/* List View */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="mb-8 text-2xl font-serif">All Movements</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedMovements.map(movement => (
            <Link
              key={movement.id}
              href={`/movements/${movement.slug}`}
              className="group/card relative h-64 overflow-hidden bg-neutral-100 block rounded-md shadow-sm"
            >
              <Image
                src={movement.image}
                alt={movement.name}
                fill
                className="object-cover group-hover/card:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-lg font-serif font-medium">{movement.name}</h3>
                <p className="text-sm text-neutral-300 line-clamp-1">{movement.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
