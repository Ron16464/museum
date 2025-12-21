import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { slugify } from '@/lib/utils';


const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET() {
    try {
        // We need artists with at least one artwork to show an image
        // Supabase join syntax to get a single artwork for the image
        const { data, error } = await supabase
            .from('artists')
            .select(`
                id,
                name,
                slug,
                image_url,
                seo_title,
                seo_description,
                artworks (
                    image_url,
                    movements (name)
                )
            `);

        if (error) throw error;

        // Process to get a thumbnail and primary movement
        const artistsWithImages = data.map((artist: any) => {
            const firstArt = artist.artworks?.[0];
            return {
                id: artist.id,
                name: artist.name,
                slug: artist.slug,
                image_url: artist.image_url || firstArt?.image_url || null,
                // Use the movement of the first artwork as a tag
                primary_movement: firstArt?.movements?.name || 'Artist',
                artwork_count: artist.artworks?.length || 0,
                seo_title: artist.seo_title,
                seo_description: artist.seo_description
            };
        }).filter((a: any) => a.artwork_count > 0);



        return NextResponse.json(artistsWithImages);
    } catch (error) {
        console.error("Artist Fetch Error:", error);
        return NextResponse.json({ error: 'Failed to fetch artists' }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        
        if (!body.slug && body.name) {
            body.slug = slugify(body.name);
        }

        const { data, error } = await supabase
            .from('artists')
            .insert(body)
            .select()
            .single();

        if (error) throw error;
        return NextResponse.json(data);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
