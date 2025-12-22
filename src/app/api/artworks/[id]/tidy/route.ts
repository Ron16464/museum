import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { tidyMetadataWithAI } from '@/lib/ai-service';

export const dynamic = 'force-dynamic';

export async function POST(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const supabase = getSupabaseAdmin();
    try {
        const { id } = await params;
        const body = await req.json();
        
        // Input can be an explicit string or we can fallback to the current title
        let input = body.input;
        
        if (!input) {
            const { data: artwork } = await supabase
                .from('artworks')
                .select('title, image_url')
                .eq('id', id)
                .single();
            
            // Use title or the filename part of the URL
            input = artwork?.title || artwork?.image_url || '';
        }

        const tidied = await tidyMetadataWithAI(input);

        return NextResponse.json(tidied);
    } catch (error) {
        console.error("AI Tidy API Failed:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
