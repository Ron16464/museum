import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { slugify } from '@/lib/utils';


const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET() {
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
