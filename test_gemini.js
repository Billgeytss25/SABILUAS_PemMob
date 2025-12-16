const { GoogleGenerativeAI } = require("@google/generative-ai");

const GEMINI_API_KEY = "AIzaSyB7HNmY4P1BTsCcS8twxVEaniI1avGQrig";

async function main() {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    try {
        // For listing models, we don't need a specific model instance
        // Note: The SDK might not expose listModels directly on the main class in all versions,
        // but usually it's good to check what's available. 
        // Actually, the node SDK doesn't have a direct listModels helper easily accessible 
        // without using the direct ModelService. 
        // Let's just try to hit the API directly using fetch to list models.

        // Using simple fetch to debug raw API availability
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${GEMINI_API_KEY}`);
        const data = await response.json();

        if (data.models) {
            console.log("AVAILABLE MODELS:");
            data.models.forEach(m => {
                if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes("generateContent")) {
                    console.log(`- ${m.name}`);
                }
            });
        } else {
            console.log("ERROR LISTING MODELS:", JSON.stringify(data, null, 2));
        }

    } catch (error) {
        console.error("Script Error:", error);
    }
}

main();
