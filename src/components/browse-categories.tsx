import Link from "next/link";

const CATEGORIES = [
    { name: "All", slug: "all" },
    { name: "Surrealism", slug: "surrealism" },
    { name: "Impressionism", slug: "impressionism" },
    { name: "Renaissance", slug: "renaissance" },
    { name: "Modern Art", slug: "modern art" },
];

export function BrowseCategories() {
    return (
        <section className="py-10 px-6 container mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-4">
                {CATEGORIES.map((cat) => (
                    <Link 
                        href={`/browse/${cat.slug}`} 
                        key={cat.slug} 
                        className="px-6 py-2 text-sm uppercase tracking-widest font-medium text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white border border-transparent hover:border-neutral-200 dark:hover:border-neutral-800 rounded-full transition-all"
                    >
                        {cat.name}
                    </Link>
                ))}
            </div>
        </section>
    );
}
