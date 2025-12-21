"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Share2, X, ZoomIn, Copy, Instagram, Printer as Pinterest, Facebook, Twitter } from 'lucide-react';
import { Artwork, Artist, Movement } from '@/lib/api';

interface ArtworkDetailClientProps {
    artwork: Artwork;
    artist: Artist;
    movement: Movement;
    relatedArtworks: Artwork[];
}

export function ArtworkDetailClient({ artwork, artist, movement, relatedArtworks }: ArtworkDetailClientProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `${artwork.title} by ${artist.name}`;
    
    switch (platform) {
      case 'copy':
        navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
        break;
      case 'instagram':
        window.open(`https://www.instagram.com/`, '_blank'); // Instagram doesn't have a direct share URL like others, usually just profile or app-based sharing
        break;
      case 'pinterest':
        window.open(`https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(artwork.image)}&description=${encodeURIComponent(text)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
    }
  };

  return (
    <>
      {/* Artwork Detail */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Image */}
            <div>
              <div className="relative bg-neutral-100 aspect-[4/3] sm:aspect-[3/4] lg:aspect-[4/3] group rounded-lg overflow-hidden flex items-center justify-center border border-neutral-100 shadow-inner">
                <Image
                  src={artwork.image}
                  alt={artwork.title}
                  fill
                  className="object-contain p-4"
                  priority
                />
                <button
                  onClick={() => setIsZoomed(true)}
                  className="absolute bottom-4 right-4 bg-white/90 hover:bg-white p-3 shadow-lg transition-colors rounded-full z-10"
                  aria-label="Zoom image"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="mb-6">
                <h1 className="mb-3 text-4xl font-serif">{artwork.title}</h1>
                <Link
                  href={`/artists/${artist.slug}`}
                  className="text-neutral-900 hover:text-neutral-700 transition-colors inline-block mb-2 text-xl font-medium"
                >
                  {artist.name}
                </Link>
                <div className="text-neutral-600">{artwork.year}</div>
              </div>

              {/* Details */}
              <div className="space-y-4 pb-6 border-b border-neutral-200">
                {artwork.medium && (
                    <div>
                        <div className="text-sm text-neutral-600 mb-1">Medium</div>
                        <div className="text-neutral-900 font-medium">{artwork.medium}</div>
                    </div>
                )}
                {artwork.dimensions && (
                    <div>
                        <div className="text-sm text-neutral-600 mb-1">Dimensions</div>
                        <div className="text-neutral-900 font-medium">{artwork.dimensions}</div>
                    </div>
                )}
                {artwork.location && (
                    <div>
                        <div className="text-sm text-neutral-600 mb-1">Location</div>
                        <div className="text-neutral-900 font-medium">{artwork.location}</div>
                    </div>
                )}
                <div>
                  <div className="text-sm text-neutral-600 mb-1">Movement</div>
                  <Link
                    href={`/movements/${movement.slug}`}
                    className="text-neutral-900 hover:text-neutral-700 transition-colors font-medium border-b border-neutral-300 hover:border-neutral-900"
                  >
                    {movement.name}
                  </Link>
                </div>
              </div>

              {/* Description */}
              <div className="py-6 border-b border-neutral-200">
                <h3 className="mb-3 text-lg font-medium">About this work</h3>
                <p className="text-neutral-700 leading-relaxed text-lg">
                  {artwork.description}
                </p>
              </div>



              {/* Share */}
              <div className="pt-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-4">Share this Artwork</h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleShare('copy')}
                    className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-all hover:scale-110"
                    title="Copy Link"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleShare('twitter')}
                    className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-all hover:scale-110"
                    title="Share on Twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleShare('facebook')}
                    className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-all hover:scale-110"
                    title="Share on Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleShare('instagram')}
                    className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-all hover:scale-110"
                    title="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleShare('pinterest')}
                    className="p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-all hover:scale-110"
                    title="Pinterest"
                  >
                    <Pinterest className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Artworks */}
      {relatedArtworks.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="mb-8 text-2xl font-serif">Related Artworks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedArtworks.map(relatedArtwork => (
              <Link
                key={relatedArtwork.id}
                href={`/artworks/${relatedArtwork.id}`}
                className="group bg-white overflow-hidden hover:shadow-lg transition-shadow rounded-lg block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-neutral-100 relative">
                  <Image
                    src={relatedArtwork.image}
                    alt={relatedArtwork.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="text-neutral-900 mb-1 font-medium font-serif text-lg">
                    {relatedArtwork.title}
                  </div>
                  {/* Note: We'd need artist names for related artworks to display here perfectly, 
                      but for now we might skip or fetch deeper if needed. 
                      Added join to API so we might have it. */}
                   {/* <div className="text-sm text-neutral-600">
                      {relatedArtist?.name}, {relatedArtwork.year}
                    </div> */}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Zoom Modal */}
      {isZoomed && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setIsZoomed(false)}
        >
          <button
            onClick={() => setIsZoomed(false)}
            className="absolute top-4 right-4 text-white hover:text-neutral-300 transition-colors"
            aria-label="Close zoom"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative w-full h-full max-w-5xl max-h-[90vh]">
            <Image
                src={artwork.image}
                alt={artwork.title}
                fill
                className="object-contain"
                onClick={(e) => e.stopPropagation()}
             />
          </div>
        </div>
      )}
    </>
  );
}
