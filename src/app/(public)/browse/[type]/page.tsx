
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import Link from "next/link";

export const dynamic = 'force-dynamic';
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { notFound } from "next/navigation";

// Generate static params for all movements
export async function generateStaticParams() {
  const supabase = getSupabaseAdmin();
  const { data: movements } = await supabase.from("movements").select("name");
  
  if (!movements) return [];

  return movements.map((m: { name: string }) => ({
    type: m.name,
  }));
}

export default async function BrowsePage({ params: paramsPromise }: { params: Promise<{ type: string }> }) {
    const supabase = getSupabaseAdmin();
    const params = await paramsPromise;
    const type = decodeURIComponent(params.type);
    const displayTitle = type.charAt(0).toUpperCase() + type.slice(1);

    // Fetch artworks for this movement directly
    const { data: artworks, error } = await supabase
        .from("artworks")
        .select(`
            *,
            artists (name),
            movements (name)
        `)
        .eq("movements.name", type); 
        // Note: This assumes we can filter by joined column or we need to filter by movement_id.
        // Usually Supabase requires inner join filter syntax: .eq('movements.name', type) might not work directly on client SDK without !inner modifier or specific syntax.
        // Let's check how the API did it.
        // API was: fetch('/api/artworks?movement=...')
        // API code (likely) did explicit filtering.
        // Let's try: .eq('movements.name', type) is NOT valid standard PostgREST on embedded resource unless inner joined.
        
    // Better approach: Get movement ID first, then fetch artworks.
    const { data: movementData } = await supabase
        .from("movements")
        .select("id")
        .ilike("name", type) // Case insensitive match better
        .single();
        
    let finalArtworks: any[] = [];
    
    if (movementData) {
        const { data } = await supabase
            .from("artworks")
            .select(`
                *,
                artists (name),
                movements (name)
            `)
            .eq("movement_id", movementData.id);
        finalArtworks = data || [];
    }

    return (
        <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50 font-sans">
            <nav className="w-full bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 py-4 px-8 flex justify-between items-center sticky top-0 z-50">
                <div className="font-bold text-xl tracking-tight uppercase">Museum</div>
                <div className="space-x-4 text-sm font-medium">
                    <Link href="/" className="hover:text-neutral-600 transition-colors">Collection</Link>
                    <Link href="/browse" className="text-neutral-900 dark:text-white font-bold transition-colors">Browse</Link>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto p-8 space-y-12">
                <header className="space-y-4 pt-10 pb-8 border-b border-neutral-200 dark:border-neutral-800">
                    <Link href="/" className="flex items-center text-sm text-neutral-500 hover:text-black dark:hover:text-white transition-colors mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Collection
                    </Link>
                    <h1 className="text-5xl font-thin tracking-tighter text-neutral-900 dark:text-white">
                        Browsing: <span className="font-bold">{displayTitle}</span>
                    </h1>
                </header>

                {finalArtworks.length === 0 ? (
                    <div className="text-center py-20 text-neutral-400">
                        <p>No artworks found for this category.</p>
                        <Link href="/" className="text-blue-500 hover:underline mt-2 inline-block">
                            Return to Home
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {finalArtworks.map((art: any) => (
                            <Link href={`/artworks/${art.id}`} key={art.id} className="group block">
                                <article className="bg-white dark:bg-neutral-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-100 dark:border-neutral-700 h-full flex flex-col">
                                    <div className="relative aspect-[4/3] bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
                                        {art.image_url ? (
                                            <img
                                                src={art.image_url}
                                                alt={art.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center w-full h-full text-neutral-300">
                                                No Image
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-semibold leading-tight group-hover:text-blue-600 transition-colors">
                                                {art.title}
                                            </h3>
                                            <span className="text-xs font-mono text-neutral-400 border border-neutral-200 dark:border-neutral-600 px-2 py-0.5 rounded-full whitespace-nowrap ml-2">
                                                {art.year || 'N/A'}
                                            </span>
                                        </div>
                                        <div className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-4">
                                            {art.artists?.name || 'Unknown Artist'}
                                        </div>
                                        <p className="text-neutral-600 dark:text-neutral-400 text-sm line-clamp-3 mb-6 flex-grow">
                                            {art.description}
                                        </p>
                                        <div className="flex items-center text-sm font-semibold text-neutral-900 dark:text-white mt-auto">
                                            View Details <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                                        </div>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
