import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";

// Lazy Client Getters
function getOpenAI() {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("Missing OPENAI_API_KEY");
    }
    return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

function getAnthropic() {
    if (!process.env.ANTHROPIC_API_KEY) {
        throw new Error("Missing ANTHROPIC_API_KEY");
    }
    return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
}

export interface ArtworkAnalysis {
    artist: string;
    movement: string;
    year: number | null;
    description: string;
    provenance: string;
    medium: string;
    dimensions: string;
    location: string;
    seo_title: string;
    seo_description: string;
    image_alt: string;
}

// Fallback object
const FALLBACK_ANALYSIS: ArtworkAnalysis = {
    artist: 'Unknown',
    movement: 'Unknown',
    year: null,
    description: 'Analysis unavailable via selected provider.',
    provenance: '',
    medium: '',
    dimensions: '',
    location: '',
    seo_title: '',
    seo_description: '',
    image_alt: ''
};

function safeParseJson<T = any>(input: unknown): T | null {
    if (!input) return null;
    if (typeof input === 'object') return input as T;
    if (typeof input === 'string') {
        try {
            return JSON.parse(input) as T;
        } catch {
            const cleaned = (input as string).replace(/```json/g, '').replace(/```/g, '').trim();
            try {
                return JSON.parse(cleaned) as T;
            } catch {
                return null;
            }
        }
    }
    return null;
}

export async function analyzeWithOpenAI(base64Image: string): Promise<ArtworkAnalysis> {
    try {
        const openai = getOpenAI();
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "user",
                    content: [
                        { type: "text", text: "Analyze this artwork. Return a JSON object with keys: artist, movement, year (number), description, provenance (historical if known), medium (e.g. Oil on canvas), dimensions (e.g. 50x70cm), location (current museum or gallery if known), seo_title (max 60 chars), seo_description (max 160 chars), image_alt. Respond with ONLY the JSON." },
                        { type: "image_url", image_url: { url: `data:image/jpeg;base64,${base64Image}` } }
                    ]
                }
            ],
            response_format: { type: "json_object" }
        });

        const raw = completion.choices[0].message.content;
        return safeParseJson<ArtworkAnalysis>(raw) ?? FALLBACK_ANALYSIS;
    } catch (error) {
        console.error("OpenAI Analysis Failed:", error);
        return FALLBACK_ANALYSIS;
    }
}

export async function analyzeWithClaude(base64Image: string): Promise<ArtworkAnalysis> {
    try {
        const anthropic = getAnthropic();
        const msg = await anthropic.messages.create({
            model: "claude-haiku-4-5-20251001",
            max_tokens: 1024,
            messages: [
                {
                    role: "user",
                    content: [
                        { type: "image", source: { type: "base64", media_type: "image/jpeg", data: base64Image } },
                        { type: "text", text: "Analyze this artwork. Return ONLY a valid JSON object with keys: artist, movement, year (integer or null), description, provenance (historical if known), medium (e.g. Oil on canvas), dimensions (e.g. 50x70cm), location (current museum or gallery if known), seo_title (max 60 chars), seo_description (max 160 chars), image_alt. Respond with ONLY the JSON." }
                    ]
                }
            ]
        });

        const first = Array.isArray(msg.content) ? msg.content[0] : msg.content;
        const text = (first as any)?.text ?? (typeof first === 'string' ? first : null);
        return safeParseJson<ArtworkAnalysis>(text) ?? FALLBACK_ANALYSIS;
    } catch (error) {
        console.error("Anthropic Analysis Failed:", error);
        return FALLBACK_ANALYSIS;
    }
}

export async function generateInfoWithOpenAI(subject: string, type: 'artist' | 'movement'): Promise<any> {
    const prompt = type === 'artist' 
        ? `Generate info for artist "${subject}". Return JSON with: bio (2 paragraphs), birth_year (number), death_year (number or null), seo_title, seo_description.`
        : `Generate info for art movement "${subject}". Return JSON with: description (2 paragraphs), seo_title, seo_description.`;

    try {
        const openai = getOpenAI();
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            response_format: { type: "json_object" }
        });
        const raw = completion.choices[0].message.content;
        return safeParseJson(raw) ?? {};
    } catch (error) {
        console.error("AI Generation Failed:", error);
        return {};
    }
}

export async function tidyMetadataWithAI(rawInfo: string): Promise<Partial<ArtworkAnalysis>> {
    const prompt = `Tidy up the following artwork metadata. 
Look for patterns in the input (often filenames or messy tags) to extract: title, artist, year, location, medium.
Example Input: "Egon_Schiele_-_Sonnenblumen_I_-_2494_-_Österreichische_Galerie_Belvedere.jpg"
Example Output: {"title": "Sonnenblumen", "artist": "Egon Schiele", "location": "Austrian Gallery Belvedere"}

Input to tidy: "${rawInfo}"

Return ONLY a valid JSON object with keys: title, artist, year, location, medium. Only include fields you are confident about.`;

    try {
        const openai = getOpenAI();
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            response_format: { type: "json_object" }
        });
        const raw = completion.choices[0].message.content;
        return safeParseJson(raw) ?? {};
    } catch (error) {
        console.error("AI Tidy Failed:", error);
        return {};
    }
}
