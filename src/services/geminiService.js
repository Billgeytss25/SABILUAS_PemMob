import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY, SYSTEM_PROMPT } from "../utils/constants";

// Inisialisasi Gemini
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const analyzeImageWithGemini = async (base64Image) => {
    // Update model list to include all potential 2.0 variants
    const modelsToTry = ["gemini-2.0-flash-001", "gemini-2.0-flash", "gemini-2.0-flash-exp", "gemini-2.5-flash"];

    for (const modelName of modelsToTry) {
        try {
            console.log(`Trying model: ${modelName}...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const prompt = SYSTEM_PROMPT;

            const imagePart = {
                inlineData: {
                    data: base64Image,
                    mimeType: "image/jpeg",
                },
            };

            const result = await model.generateContent([prompt, imagePart]);
            const response = await result.response;
            const text = response.text();

            console.log(`Success with ${modelName}. Response:`, text);

            let cleanInfo = text.replace(/```json/g, "").replace(/```/g, "").trim();
            try {
                return JSON.parse(cleanInfo);
            } catch (parseError) {
                console.error("JSON Parse Error:", parseError);
                // If JSON parsing fails, return a default error object but don't throw to retry loop
                // because the model DID work, it just gave bad output.
                return {
                    kategori: "Error Parsing",
                    nama_benda: "Tidak diketahui",
                    harga_estinasi_per_kg: 0,
                    saran_pengolahan: "Gagal membaca format data dari AI. Coba lagi.",
                    confidence: 0
                };
            }

        } catch (error) {
            console.warn(`Failed with model ${modelName}:`, error.message);

            // If error is 503 (Overloaded), wait and retry ONCE
            if (error.message.includes("503") || error.message.includes("overloaded")) {
                console.log(`Model ${modelName} overloaded. Retrying in 2 seconds...`);
                await delay(2000);
                try {
                    // Retry logic here (copy-paste call basically)
                    const model = genAI.getGenerativeModel({ model: modelName });
                    const imagePart = { inlineData: { data: base64Image, mimeType: "image/jpeg" } };
                    const result = await model.generateContent([SYSTEM_PROMPT, imagePart]);
                    const text = result.response.text();
                    let cleanInfo = text.replace(/```json/g, "").replace(/```/g, "").trim();
                    return JSON.parse(cleanInfo);
                } catch (retryError) {
                    console.warn(`Retry failed for ${modelName}:`, retryError.message);
                }
            }

            // If it's the last model, throw the error
            if (modelName === modelsToTry[modelsToTry.length - 1]) {
                console.error("All models failed.");
                throw error;
            }
            // Otherwise continue to next model
        }
    }
};
