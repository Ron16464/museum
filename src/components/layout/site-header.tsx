"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { SearchInput } from "./search-input";

export function SiteHeader() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    useEffect(() => {
        setIsMenuOpen(false);
        setIsSearchOpen(false);
    }, [pathname]);

    const routes = [
        { href: "/", label: "Collection" },
        { href: "/browse", label: "Browse" },
        { href: "/about", label: "About" },
    ];

    const isAdmin = pathname?.startsWith('/Admin4Museum');

    return (
        <header className="sticky top-0 z-50 w-full border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/" className="font-bold text-xl tracking-tight uppercase hover:opacity-80 transition-opacity">
                        Museum
                    </Link>

                    <nav className="hidden md:flex items-center gap-6">
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={`text-sm font-medium transition-colors hover:text-black dark:hover:text-white ${
                                    pathname === route.href
                                        ? "text-black dark:text-white"
                                        : "text-neutral-500 dark:text-neutral-400"
                                }`}
                            >
                                {route.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    {/* Desktop Search */}
                    <div className="hidden md:block w-[200px] lg:w-[300px]">
                        <SearchInput />
                    </div>

                    {/* Admin Link */}
                     <Link href="/Admin4Museum" className={`hidden md:block text-sm font-medium transition-colors ${isAdmin ? "text-black dark:text-white" : "text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white"}`}>
                        Admin
                    </Link>

                    {/* Mobile Menu & Search Toggle */}
                    <div className="flex md:hidden items-center gap-2">
                         <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(!isSearchOpen)}>
                            <Search className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Search Bar */}
            {isSearchOpen && (
                <div className="md:hidden border-t border-neutral-200 dark:border-neutral-800 p-4 bg-white dark:bg-neutral-900 animate-in slide-in-from-top-2">
                    <SearchInput />
                </div>
            )}

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 absolute w-full h-[calc(100vh-64px)] overflow-y-auto">
                    <nav className="flex flex-col p-4 gap-4">
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={`text-lg font-medium p-2 rounded-lg ${
                                    pathname === route.href
                                        ? "bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white"
                                        : "text-neutral-600 dark:text-neutral-400"
                                }`}
                            >
                                {route.label}
                            </Link>
                        ))}
                         <Link
                                href="/Admin4Museum"
                                className={`text-lg font-medium p-2 rounded-lg ${
                                    isAdmin
                                        ? "bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white"
                                        : "text-neutral-600 dark:text-neutral-400"
                                }`}
                            >
                                Admin Area
                            </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
