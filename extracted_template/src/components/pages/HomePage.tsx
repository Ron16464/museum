import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { artworks, artists, movements } from '../../data/museumData';
import { getImage } from '../../utils/imageMapping';

export function HomePage() {
  const featuredArtworks = artworks.filter(art => art.featured);
  const featuredArtwork = featuredArtworks[0];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] bg-neutral-900 overflow-hidden">
        {featuredArtwork && (
          <>
            <img
              src={getImage(featuredArtwork.image)}
              alt={featuredArtwork.title}
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />
          </>
        )}
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end pb-16">
          <div className="text-white max-w-2xl">
            <div className="text-sm uppercase tracking-wider text-neutral-300 mb-3">
              Featured Artwork
            </div>
            <h1 className="mb-4">{featuredArtwork?.title}</h1>
            <p className="text-neutral-200 mb-6 max-w-xl">
              Explore Minnesota's rich visual arts heritage through our digital collection 
              of artists, movements, and artworks that define the creative landscape of the North Star State.
            </p>
            <Link
              to={`/artwork/${featuredArtwork?.id}`}
              className="inline-flex items-center space-x-2 bg-white text-neutral-900 px-6 py-3 hover:bg-neutral-100 transition-colors"
            >
              <span>View Artwork</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-3">Explore the Collection</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Discover Minnesota artists and the movements that shaped their work
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Artists */}
            <Link
              to="/artists"
              className="group relative h-80 overflow-hidden bg-neutral-100"
            >
              <img
                src={getImage('artist-abstract')}
                alt="Artists"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="mb-2">Artists</h3>
                <p className="text-neutral-200 mb-4">
                  {artists.length} Minnesota artists in the collection
                </p>
                <div className="inline-flex items-center space-x-2 text-white group-hover:translate-x-2 transition-transform">
                  <span>Browse Artists</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Movements */}
            <Link
              to="/movements"
              className="group relative h-80 overflow-hidden bg-neutral-100"
            >
              <img
                src={getImage('gallery')}
                alt="Movements"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="mb-2">Movements</h3>
                <p className="text-neutral-200 mb-4">
                  {movements.length} art movements spanning decades
                </p>
                <div className="inline-flex items-center space-x-2 text-white group-hover:translate-x-2 transition-transform">
                  <span>Browse Movements</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Artworks Carousel */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="mb-2">Featured Artworks</h2>
              <p className="text-neutral-600">
                Highlights from our collection
              </p>
            </div>
            <Link
              to="/artists"
              className="text-neutral-600 hover:text-neutral-900 transition-colors inline-flex items-center space-x-2"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArtworks.map(artwork => {
              const artist = artists.find(a => a.id === artwork.artistId);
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
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl text-neutral-900 mb-2">{artworks.length}</div>
              <div className="text-neutral-600">Artworks</div>
            </div>
            <div>
              <div className="text-4xl text-neutral-900 mb-2">{artists.length}</div>
              <div className="text-neutral-600">Artists</div>
            </div>
            <div>
              <div className="text-4xl text-neutral-900 mb-2">{movements.length}</div>
              <div className="text-neutral-600">Movements</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
