import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { slugify } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export async function GET() {
    const supabase = getSupabaseAdmin();
    try {
        const { data, error } = await supabase
            .from('movements')
            .select(`
                *,
                artworks (count)
            `)
            .order('name');

        if (error) throw error;

        // Flatten count
        const movements = data.map((m: any) => ({
            ...m,
            artwork_count: m.artworks?.[0]?.count || 0
        }));

        return NextResponse.json(movements);
    } catch (error) {
         return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    const supabase = getSupabaseAdmin();
    try {
        const body = await req.json();

        if (!body.slug && body.name) {
            body.slug = slugify(body.name);
        }

        const { data, error } = await supabase
            .from('movements')
            .insert(body)
            .select()
            .single();
        
        if (error) throw error;
        return NextResponse.json(data);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
