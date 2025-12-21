const OpenAI = require("openai");
const Anthropic = require("@anthropic-ai/sdk");
const fs = require('fs');

// Read keys manually
const envFile = fs.readFileSync('.env.local', 'utf8');
const openAIKey = envFile.split('\n').find(l => l.startsWith('OPENAI_API_KEY='))?.split('=')[1]?.trim();
const anthropicKey = envFile.split('\n').find(l => l.startsWith('ANTHROPIC_API_KEY='))?.split('=')[1]?.trim();

async function testProviders() {
    console.log("--- Testing OpenAI ---");
    if (!openAIKey) {
        console.log("❌ Missing OPENAI_API_KEY");
    } else {
        try {
            const openai = new OpenAI({ apiKey: openAIKey });
            const completion = await openai.chat.completions.create({
                messages: [{ role: "user", content: "Hello" }],
                model: "gpt-4o-mini",
            });
            console.log("✅ OpenAI Works:", completion.choices[0].message.content.substring(0, 30) + "...");
        } catch (e) {
            console.error("❌ OpenAI Failed:", e.message);
        }
    }

    console.log("\n--- Testing Anthropic ---");
    if (!anthropicKey) {
        console.log("❌ Missing ANTHROPIC_API_KEY");
    } else {
        try {
            const anthropic = new Anthropic({ apiKey: anthropicKey });
            const message = await anthropic.messages.create({
                max_tokens: 10,
                messages: [{ role: "user", content: "Hello" }],
                model: "claude-3-opus-20240229",
            });
            console.log("✅ Anthropic Works:", message.content[0].text);
        } catch (e) {
            console.error("❌ Anthropic Failed:", e.message);
        }
    }
}

testProviders();
