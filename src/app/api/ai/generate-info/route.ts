import { NextRequest, NextResponse } from 'next/server';
import { generateInfoWithOpenAI } from '@/lib/ai-service';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
    try {
        const { subject, type } = await req.json();
        
        if (!subject || !type) {
            return NextResponse.json({ error: 'Missing subject or type' }, { status: 400 });
        }

        const data = await generateInfoWithOpenAI(subject, type);
        return NextResponse.json(data);
    } catch (error) {
        console.error("Generate API error:", error);
        return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
    }
}
