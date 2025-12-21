import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';
// import { GoogleGenerativeAI } from '@google/generative-ai';
import { createClient } from '@supabase/supabase-js';
import { analyzeWithClaude, analyzeWithOpenAI } from '@/lib/ai-service';
import { slugify } from '@/lib/utils';

// Initialize Gemini
// Initialize Gemini (Unused currently, but keeping dependency if needed later)
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
// const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

// Initialize Supabase (Service Role key needed for database inserts if strict RLS, or Anon if policy allows)
// Using Service Role for backend processing is safer to bypass RLS for ingestion.
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
    console.log("Gemini Key Length:", process.env.GEMINI_API_KEY?.length);
    try {
        const formData = await req.formData();
        const files = formData.getAll('files') as File[];

        if (!files || files.length === 0) {
            return NextResponse.json({ error: 'No files uploaded' }, { status: 400 });
        }

        const results = [];

        for (const file of files) {
            const arrayBuffer = await file.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            // 1. Resize Image
            const resizedBuffer = await sharp(buffer)
                .resize({ width: 1920, withoutEnlargement: true })
                .toBuffer();

            // Convert to base64 for Gemini
            const base64Image = resizedBuffer.toString('base64');

            // 1.5 Upload to Supabase Storage
            const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '-')}`;
            const { error: uploadError } = await supabase.storage
                .from('artworks')
                .upload(filename, resizedBuffer, {
                    contentType: file.type || 'image/jpeg',
                    upsert: true
                });

            if (uploadError) {
                console.error("Upload Error:", uploadError);
            }

            const { data: publicUrlData } = supabase.storage
                .from('artworks')
                .getPublicUrl(filename);

            const imageUrl = publicUrlData.publicUrl;

            // 2. Analyze with AI (Multi-Provider)
            const provider = formData.get('provider') as string || 'openai';
            let analysis;

            console.log(`Analyzing ${file.name} with ${provider}...`);

            if (provider === 'anthropic') {
                analysis = await analyzeWithClaude(base64Image);
            } else {
                // Default to OpenAI
                analysis = await analyzeWithOpenAI(base64Image);
            }

            // 3. Insert into Supabase (Use 'analysis' which is either real or fallback)
            // Handle Artist
            const { data: artistData, error: artistError } = await supabase
                .from('artists')
                .upsert({ 
                    name: analysis.artist,
                    slug: slugify(analysis.artist)
                }, { onConflict: 'name' })
                .select()
                .single();

            if (artistError) console.error("Artist Error:", artistError);

            // Handle Movement
            const { data: movementData, error: movementError } = await supabase
                .from('movements')
                .upsert({ 
                    name: analysis.movement,
                    slug: slugify(analysis.movement)
                }, { onConflict: 'name' })
                .select()
                .single();

            if (movementError) console.error("Movement Error:", movementError);

            // Handle Artwork
            const { data: artworkData, error: artworkError } = await supabase
                .from('artworks')
                .insert({
                    title: analysis.seo_title || file.name, // Prefer SEO title if available
                    slug: slugify(analysis.seo_title || file.name),
                    description: analysis.description,
                    image_url: imageUrl,
                    year: analysis.year,
                    artist_id: artistData?.id,
                    movement_id: movementData?.id,
                    provenance: analysis.provenance,
                    medium: analysis.medium,
                    dimensions: analysis.dimensions,
                    location: analysis.location,
                    seo_title: analysis.seo_title,
                    seo_description: analysis.seo_description,
                    image_alt: analysis.image_alt,
                    raw_analysis: analysis
                })
                .select()
                .single();

            if (artworkError) console.error("Artwork Error:", artworkError);

            results.push({
                file: file.name,
                analysis,
                status: artworkError ? 'error' : 'success'
            });

            // Rate Limiting Delay (less critical for paid OpenAI/Anthropic, but good practice)
            await new Promise(r => setTimeout(r, 1000));
        }

        return NextResponse.json({ success: true, results });
    } catch (error) {
        console.error("Upload error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
