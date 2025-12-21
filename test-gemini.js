const { GoogleGenerativeAI } = require("@google/generative-ai");
// require('dotenv').config({ path: '.env.local' });

// Manually parsing .env.local because dotenv might not handle multiline or some formats automatically in this script context if not installed
const fs = require('fs');
const envFile = fs.readFileSync('.env.local', 'utf8');
const keyLine = envFile.split('\n').find(line => line.startsWith('GEMINI_API_KEY='));
const key = keyLine ? keyLine.split('=')[1].trim() : '';

const genAI = new GoogleGenerativeAI(key);

async function listModels() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // Dummy init to access client? No, need direct list check if possible, or just try common ones.
        // The SDK doesn't always expose listModels directly on the main client in all versions, 
        // but the error message suggested calling "ListModels".
        // Let's try to match the error's suggestion by using a different approach or just trying 'gemini-pro-vision'.

        // Actually, checking the google-generative-ai docs, usually you just pick a model.
        // If flash-001 is missing, maybe it's just 'gemini-1.5-flash-latest' or 'gemini-pro'.

        console.log("Testing gemini-1.5-flash-001...");
        try {
            const m = genAI.getGenerativeModel({ model: "gemini-1.5-flash-001" });
            await m.generateContent("test");
            console.log("gemini-1.5-flash-001 WORKS");
        } catch (e) { console.log("gemini-1.5-flash-001 failed:", e) }

        console.log("Testing gemini-1.5-pro...");
        try {
            const m = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
            await m.generateContent("test");
            console.log("gemini-1.5-pro WORKS");
        } catch (e) { console.log("gemini-1.5-pro failed:", e) }

        console.log("Testing gemini-pro...");
        try {
            const m = genAI.getGenerativeModel({ model: "gemini-pro" });
            await m.generateContent("test");
            console.log("gemini-pro WORKS");
        } catch (e) { console.log("gemini-pro failed:", e) }

    } catch (error) {
        console.error("Error:", error);
    }
}

listModels();
