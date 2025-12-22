import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> } // Params are now a Promise in Next.js 15
) {
    const supabase = getSupabaseAdmin();
    try {
        const { id } = await params;

        const { data, error } = await supabase
            .from('artworks')
            .select(`
                *,
                artists (name),
                movements (name)
            `)
            .eq('id', id)
            .single();

        if (error) {
            console.error("Fetch Error:", error);
            return NextResponse.json({ error: 'Artwork not found' }, { status: 404 });
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const supabase = getSupabaseAdmin();
    try {
        const { id } = await params;
        const body = await req.json();
        console.log("PATCH Artwork Request body:", body);

        // 1. Handle Artist Upsert if provided
        let artist_id = body.artist_id;
        if (body.artist_name) {
            const { data: artist, error: aError } = await supabase
                .from('artists')
                .upsert({ name: body.artist_name }, { onConflict: 'name' })
                .select().single();
            if (aError) {
                console.error("Artist Upsert Error:", aError);
                throw aError;
            }
            if (artist) artist_id = artist.id;
        }

        // 2. Handle Movement Upsert if provided
        let movement_id = body.movement_id;
        if (body.movement_name) {
            const { data: movement, error: mError } = await supabase
                .from('movements')
                .upsert({ name: body.movement_name }, { onConflict: 'name' })
                .select().single();
            if (mError) {
                console.error("Movement Upsert Error:", mError);
                throw mError;
            }
            if (movement) movement_id = movement.id;
        }

        // 3. Update Artwork
        const parsedYear = body.year ? parseInt(body.year.toString()) : null;
        const updateData: any = {
            title: body.title,
            description: body.description,
            year: isNaN(parsedYear as number) ? null : parsedYear,
            provenance: body.provenance,
            medium: body.medium,
            dimensions: body.dimensions,
            location: body.location,
            seo_title: body.seo_title,
            seo_description: body.seo_description,
            image_alt: body.image_alt
        };

        if (artist_id) updateData.artist_id = artist_id;
        if (movement_id) updateData.movement_id = movement_id;

        const { data, error } = await supabase
            .from('artworks')
            .update(updateData)
            .eq('id', id)
            .select(`
                *,
                artists (slug)
            `)
            .single();

        if (error) {
            console.error("Supabase Error:", error);
            throw error;
        }
        return NextResponse.json(data);
    } catch (err: any) {
        console.error("Update Error:", err);
        return NextResponse.json({ 
            error: 'Update failed', 
            details: err.message || err.details || String(err) 
        }, { status: 500 });
    }
}

export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const supabase = getSupabaseAdmin();
    try {
        const { id } = await params;
        const { error } = await supabase.from('artworks').delete().eq('id', id);
        if (error) throw error;
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
    }
}
