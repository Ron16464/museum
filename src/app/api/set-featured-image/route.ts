import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
    const supabase = getSupabaseAdmin();
    try {
        const { type, id, imageUrl } = await req.json();

        if (!type || !id || !imageUrl) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        if (type !== 'artist' && type !== 'movement') {
            return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
        }

        const table = type === 'artist' ? 'artists' : 'movements';

        const { error } = await supabase
            .from(table)
            .update({ image_url: imageUrl })
            .eq('id', id);

        if (error) {
            console.error('Database update failed:', error);
            return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
