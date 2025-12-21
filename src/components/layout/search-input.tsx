"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

function SearchInputContent({ className, placeholder }: { className?: string, placeholder?: string }) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        setSearchQuery(searchParams.get('q') || '');
    }, [searchParams]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
        }
    };

    return (
        <form onSubmit={handleSearch} className={`relative items-center ${className || 'flex'}`}>
            <Input
                type="search"
                placeholder={placeholder || "Search..."}
                className="w-full bg-neutral-100 dark:bg-neutral-800 border-none transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
             <Button type="submit" size="icon" variant="ghost" className="absolute right-0 h-9 w-9 text-neutral-400 hover:text-neutral-900">
                <Search className="h-4 w-4" />
            </Button>
        </form>
    );
}

export function SearchInput(props: { className?: string, placeholder?: string }) {
    return (
        <Suspense fallback={<div className="w-[200px] h-9 bg-neutral-100 rounded animate-pulse" />}>
            <SearchInputContent {...props} />
        </Suspense>
    );
}
