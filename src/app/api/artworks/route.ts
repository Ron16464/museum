import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
    const supabase = getSupabaseAdmin();
    try {
        const { searchParams } = new URL(req.url);
        const movement = searchParams.get('movement');
        const artist = searchParams.get('artist');

        let query = supabase
            .from('artworks')
            .select(`
                *,
                artists!inner (name),
                movements!inner (name)
            `)
            .order('created_at', { ascending: false });

        if (movement) {
            query = query.ilike('movements.name', `%${movement}%`);
        }
        
        if (artist) {
            query = query.ilike('artists.name', `%${artist}%`);
        }

        // Note: Generic search could also happen here

        const { data, error } = await query;

        if (error) throw error;

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch artworks' }, { status: 500 });
    }
}

export async function PATCH(req: NextRequest) {
    try {
        const body = await req.json();
        const { ids, artist_id, movement_id } = body;

        if (!ids || !Array.isArray(ids) || ids.length === 0) {
            return NextResponse.json({ error: 'No IDs provided' }, { status: 400 });
        }

        const updates: any = {};
        if (artist_id) updates.artist_id = artist_id;
        if (movement_id) updates.movement_id = movement_id;

        if (Object.keys(updates).length === 0) {
            return NextResponse.json({ error: 'No updates provided' }, { status: 400 });
        }

        const supabase = getSupabaseAdmin();
        const { error } = await supabase
            .from('artworks')
            .update(updates)
            .in('id', ids);

        if (error) throw error;

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("Bulk Update Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
