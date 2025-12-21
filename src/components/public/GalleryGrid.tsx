"use client";

import { useState, useMemo } from "react";
import Image from "next/image";

interface GalleryGridProps {
  artworks: any[];
  movements: any[];
  artists: any[];
}

export function GalleryGrid({ artworks, movements, artists }: GalleryGridProps) {
  const [filterType, setFilterType] = useState<"all" | "movement" | "artist">("all");
  const [filterValue, setFilterValue] = useState<string>("");

  const filteredArtworks = useMemo(() => {
    if (filterType === "all") return artworks;
    
    return artworks.filter(art => {
      if (filterType === "movement") {
        // Check if artwork belongs to movement (assuming art['movements'] object or similar)
        return art.movements?.name === filterValue;
      }
      if (filterType === "artist") {
        return art.artists?.name === filterValue;
      }
      return true;
    });
  }, [artworks, filterType, filterValue]);

  // Extract unique movements and artists from the *fetched* data if not provided explicitly?
  // Or use the passed lists.
  
  return (

    <div className="space-y-8">
      <div className="flex flex-col items-center space-y-4">
        <div className="flex flex-wrap justify-center gap-2">
          <button 
            className={`px-4 py-2 rounded-full border transition-colors ${filterType === 'all' ? 'bg-primary text-primary-foreground border-primary' : 'bg-background hover:bg-muted'}`}
            onClick={() => { setFilterType("all"); setFilterValue(""); }}
          >
            All
          </button>
          
          {movements.map(m => (
            <button 
              key={m.id}
              className={`px-4 py-2 rounded-full border transition-colors ${filterType === 'movement' && filterValue === m.name ? 'bg-primary text-primary-foreground border-primary' : 'bg-background hover:bg-muted'}`}
              onClick={() => { setFilterType("movement"); setFilterValue(m.name); }}
            >
              {m.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 text-sm text-muted-foreground">
          <span className="self-center mr-2">Artists: </span>
          {artists.map(a => (
            <button 
              key={a.id}
              className={`px-3 py-1 rounded-full border transition-colors ${filterType === 'artist' && filterValue === a.name ? 'bg-primary text-primary-foreground border-primary' : 'bg-background hover:bg-muted'}`}
              onClick={() => { setFilterType("artist"); setFilterValue(a.name); }}
            >
              {a.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredArtworks.length > 0 ? (
            filteredArtworks.map((art: any) => {
              const artistSlug = art.artists?.slug;
              const artworkSlug = art.slug;
              const href = (artistSlug && artworkSlug) 
                ? `/${artistSlug}/${artworkSlug}` 
                : `/artworks/${art.id}`; // Fallback if slugs are missing for some reason

              return (
                <a key={art.id} className="block group relative aspect-square overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800 shadow-sm hover:shadow-md transition-all" href={href}>
                  {art.image_url ? (
                    <Image 
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" 
                        src={art.image_url} 
                        alt={art.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-neutral-400">
                      <span className="text-xs italic">No Image</span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <div className="text-sm font-medium truncate mb-0.5">{art.title}</div>
                    <div className="text-xs text-neutral-300 truncate">{art.artists?.name}</div>
                  </div>
                </a>
              );
            })
        ) : (
            <div className="col-span-full text-center py-12 text-muted-foreground">
                <p>No artworks found for this category.</p>
            </div>
        )}
      </div>
    </div>
  );
}
