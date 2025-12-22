"use client";

export const dynamic = 'force-dynamic';

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin" /></div>}>
            <SearchContent />
        </Suspense>
    );
}

function SearchContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q");
    const [results, setResults] = useState<{ artworks: any[], artists: any[] }>({ artworks: [], artists: [] });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!query) return;

        setLoading(true);
        fetch(`/api/search?q=${encodeURIComponent(query)}`)
            .then(res => res.json())
            .then(data => {
                setResults(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Search failed", err);
                setLoading(false);
            });
    }, [query]);

    if (!query) {
        return (
            <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-3xl font-serif text-neutral-900 mb-4">Search the Collection</h1>
                    <p className="text-neutral-600">Please enter a search term in the navigation bar to begin.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-50">
            <div className="bg-white border-b border-neutral-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                     <h1 className="mb-3 text-4xl font-serif text-neutral-900">Search Results</h1>
                      <p className="text-neutral-600 text-lg">
                        Showing results for <span className="font-semibold text-neutral-900">"{query}"</span>
                      </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
                    </div>
                ) : (
                    <div className="space-y-16">
                         {/* Artists Section */}
                         {results.artists && results.artists.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-serif mb-6 flex items-center gap-3">
                                    Artists 
                                    <span className="bg-neutral-100 text-neutral-600 text-sm px-2 py-1 rounded-full">{results.artists.length}</span>
                                </h2>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                                    {results.artists.map((artist) => (
                                        <Link key={artist.id} href={`/artists/${artist.slug}`} className="group text-center">
                                            <div className="aspect-square relative rounded-full overflow-hidden bg-neutral-100 mb-3 mx-auto max-w-[150px]">
                                                {artist.image_url ? (
                                                    <Image 
                                                        src={artist.image_url} 
                                                        alt={artist.name} 
                                                        fill 
                                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-neutral-400 text-2xl font-serif">
                                                        {artist.name.charAt(0)}
                                                    </div>
                                                )}
                                            </div>
                                            <h3 className="font-medium text-neutral-900 group-hover:text-neutral-700">{artist.name}</h3>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                         )}

                         {/* Artworks Section */}
                         {results.artworks && results.artworks.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-serif mb-6 flex items-center gap-3">
                                    Artworks
                                     <span className="bg-neutral-100 text-neutral-600 text-sm px-2 py-1 rounded-full">{results.artworks.length}</span>
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                     {results.artworks.map((art) => {
                                        const artistSlug = art.artists?.slug || '#';
                                        return (
                                            <Link
                                              key={art.id}
                                              href={`/${artistSlug}/${art.slug}`}
                                              className="group bg-white overflow-hidden hover:shadow-lg transition-shadow rounded-lg block"
                                            >
                                              <div className="aspect-[4/3] overflow-hidden bg-neutral-100 relative">
                                                <Image
                                                  src={art.image_url}
                                                  alt={art.title}
                                                  fill
                                                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                              </div>
                                              <div className="p-5">
                                                <div className="text-neutral-900 mb-1 font-serif text-lg leading-tight">
                                                  {art.title}
                                                </div>
                                                <div className="text-sm text-neutral-600">
                                                  {art.year || 'Unknown Year'}
                                                </div>
                                              </div>
                                            </Link>
                                        );
                                     })}
                                </div>
                            </div>
                         )}

                         {(!results.artworks?.length && !results.artists?.length) && (
                            <div className="text-center py-20 bg-white rounded-lg border border-neutral-100">
                                <p className="text-neutral-600 text-lg mb-4">No results found for "{query}".</p>
                                <Link href="/browse" className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-neutral-900 hover:bg-neutral-800">
                                    Browse Collection
                                </Link>
                            </div>
                         )}
                    </div>
                )}
            </div>
        </div>
    );
}
