"use client";

import { useState, useEffect } from "react";
import Link from 'next/link';
import { Button } from './ui/button';

export function Hero() {
    const [content, setContent] = useState({
        title: 'Experience Art',
        description: "Journey through eras and movements. A digital sanctuary for the world's most compelling works, curated by intelligence."
    });

    useEffect(() => {
        fetch('/api/settings')
            .then(res => res.json())
            .then(data => {
                if (data && data.hero_title) {
                    setContent({
                        title: data.hero_title,
                        description: data.hero_description
                    });
                }
            })
            .catch(console.error);
    }, []);

    return (
        <section className="relative h-[80vh] w-full bg-neutral-900 flex items-center justify-center overflow-hidden">
            {/* Background Image / Abstract */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />
                <img
                    src="https://images.unsplash.com/photo-1579783902614-a3fb392796dc?q=80&w=3456&auto=format&fit=crop"
                    alt="Museum Hall"
                    className="w-full h-full object-cover opacity-50"
                />
            </div>

            <div className="relative z-10 text-center max-w-4xl px-6 space-y-8">
                <h1 className="text-5xl md:text-8xl font-thin tracking-tighter text-white">
                    {/* Parse title to bold last word/part if desired, for now simple text */}
                    {content.title}
                </h1>
                <p className="text-xl md:text-2xl text-neutral-300 max-w-2xl mx-auto font-light leading-relaxed">
                    {content.description}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <Link href="#collection">
                        <Button size="lg" className="rounded-full px-8 text-lg bg-white text-black hover:bg-neutral-200">
                            Explore Collection
                        </Button>
                    </Link>
                    <Link href="/about">
                        <Button variant="outline" size="lg" className="rounded-full px-8 text-lg border-white text-white hover:bg-white/10">
                            About Museum
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
