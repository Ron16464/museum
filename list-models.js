const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const envFile = fs.readFileSync('.env.local', 'utf8');
const keyLine = envFile.split('\n').find(line => line.startsWith('GEMINI_API_KEY='));
const key = keyLine ? keyLine.split('=')[1].trim() : '';

// The SDK doesn't expose listModels nicely on the main class in all versions, so let's use fetch directly
// to hit the REST API and see what models are available for this key.
async function listModels() {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            console.error("API Error:", data.error);
        } else {
            console.log("Available Models:");
            if (data.models) {
                data.models.forEach(m => console.log(`- ${m.name} (${m.supportedGenerationMethods})`));
            } else {
                console.log("No models returned (empty list).");
            }
        }
    } catch (error) {
        console.error("Fetch Error:", error);
    }
}

listModels();
