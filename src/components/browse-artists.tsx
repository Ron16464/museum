"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

interface Artist {
    id: string;
    name: string;
    image_url: string | null;
    artwork_count: number;
}

export function BrowseArtists() {
    const [artists, setArtists] = useState<Artist[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/artists')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setArtists(data);
                } else {
                    console.error("Invalid artists data:", data);
                    setArtists([]);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return null; // Or a skeleton
    if (artists.length === 0) return null;

    return (
        <section className="py-20 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-2">
                            Featured Artists
                        </h2>
                        <p className="text-3xl md:text-4xl font-light text-neutral-900 dark:text-white">
                            View Works by <span className="font-semibold">Creator</span>
                        </p>
                    </div>
                    <Link href="/browse" className="text-sm border-b border-black dark:border-white pb-1 hover:border-blue-500 hover:text-blue-500 transition-colors">
                        View all posts
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {artists.slice(0, 4).map((artist) => (
                        <Link href={`/artists/${artist.id}`} key={artist.id} className="group block">
                            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 dark:bg-neutral-800 mb-6">
                                {artist.image_url ? (
                                    <img
                                        src={artist.image_url}
                                        alt={artist.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-neutral-300">
                                        No Image
                                    </div>
                                )}
                                {/* Overlay gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>

                            <h3 className="text-xl font-medium text-neutral-900 dark:text-white mb-2 leading-tight group-hover:underline decoration-1 underline-offset-4">
                                {artist.name}
                            </h3>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2">
                                {artist.artwork_count} Artworks available in the collection.
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
