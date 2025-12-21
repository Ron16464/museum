import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { analyzeWithOpenAI } from '@/lib/ai-service';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // 1. Get Artwork Image URL
        const { data: artwork, error: fetchError } = await supabase
            .from('artworks')
            .select('image_url')
            .eq('id', id)
            .single();

        if (fetchError || !artwork?.image_url) {
            return NextResponse.json({ error: 'Artwork not found' }, { status: 404 });
        }

        // 2. Fetch image and convert to base64
        const response = await fetch(artwork.image_url);
        const arrayBuffer = await response.arrayBuffer();
        const base64Image = Buffer.from(arrayBuffer).toString('base64');

        // 3. Analyze with AI
        const analysis = await analyzeWithOpenAI(base64Image);

        return NextResponse.json(analysis);
    } catch (error) {
        console.error("AI Analysis API Failed:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
