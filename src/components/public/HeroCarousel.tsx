"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Artwork } from "@/lib/api";

export function HeroCarousel({ artworks }: { artworks: Artwork[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  if (!artworks || artworks.length === 0) return null;

  return (
    <section className="relative h-[85vh] min-h-[600px] bg-neutral-900 overflow-hidden group">
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full">
          {artworks.map((artwork) => (
            <div key={artwork.id} className="relative flex-[0_0_100%] h-full min-w-0">
               {/* Background Image */}
               <div className="absolute inset-0">
                  <Image
                    src={artwork.image}
                    alt={artwork.title}
                    fill
                    className="object-cover opacity-60"
                    priority
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />
                
                {/* Content */}
                <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end pb-24">
                  <div className="text-white max-w-2xl">
                    <div className="text-sm uppercase tracking-wider text-neutral-300 mb-3 animate-fade-in">
                      Collection Highlight
                    </div>
                    <h1 className="mb-4 text-4xl md:text-5xl lg:text-7xl font-serif">{artwork.title}</h1>
                    <p className="text-neutral-200 mb-8 max-w-xl text-lg leading-relaxed line-clamp-3">
                       {artwork.description}
                    </p>
                    <Link
                      href={`/${artwork.artists?.slug}/${artwork.slug}`}
                      className="inline-flex items-center space-x-2 bg-white text-neutral-900 px-8 py-4 hover:bg-neutral-100 transition-all font-medium rounded-sm shadow-xl hover:scale-105"
                    >
                      <span>Explore Work</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      {artworks.length > 1 && (
        <>
          <button
            onClick={scrollPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full border border-white/20 bg-black/20 text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-black z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full border border-white/20 bg-black/20 text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-black z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
             {artworks.map((_, i) => (
                 <div key={i} className="w-2 h-2 rounded-full bg-white/30" />
             ))}
          </div>
        </>
      )}
    </section>
  );
}
