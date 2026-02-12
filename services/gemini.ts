
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { CharacterDNA, User } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * DNA SYNTHESIS: Generates a persistent visual signature for a character.
 * This is the "Top 1%" secret for character consistency.
 */
export async function synthesizeCharacterDNA(traits: any): Promise<CharacterDNA> {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Synthesize a high-precision Character DNA for a manga actor: ${JSON.stringify(traits)}. 
      Return a JSON object with:
      - 'faceSignature': A 100-word extremely detailed facial and anatomy description for prompt injection.
      - 'colorPalette': 3 primary hex codes.
      - 'styleSeed': A unique numeric seed.
      - 'traits': 5 distinct visual tags.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            faceSignature: { type: Type.STRING },
            colorPalette: { type: Type.ARRAY, items: { type: Type.STRING } },
            styleSeed: { type: Type.NUMBER },
            traits: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["faceSignature", "colorPalette", "styleSeed", "traits"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return {
      faceSignature: "Sharp angular features, determined gaze, signature anime aesthetics.",
      colorPalette: ["#FF0000", "#FFFFFF"],
      styleSeed: 12345,
      traits: ["heroic", "detailed", "consistent"]
    };
  }
}

/**
 * Character Soul Synthesis (Used in CreatorStudio)
 */
export async function generateCharacterSoul(traits: any): Promise<CharacterDNA> {
  return synthesizeCharacterDNA(traits);
}

/**
 * NEURAL FORGE: Collaborative Director chat using Gemini 3 Pro.
 */
export async function consultDirector(messages: { role: string, text: string }[], currentInput: string): Promise<string> {
  const ai = getAI();
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: "You are the Lead Neural Director at MANGAix. Your job is to brainstorm, refine, and help manifest the user's vision into a masterpiece. Suggest lighting, camera angles (wide, close-up, Dutch angle), and character beats. Keep responses cinematic and pro-active.",
      }
    });
    // Send full history as message stream or just the last turn
    const response = await chat.sendMessage({ message: `Current Context: ${JSON.stringify(messages)}. New User Direction: ${currentInput}` });
    return response.text || "Director link unstable. Re-initializing...";
  } catch (e) {
    return "The Forge is cooling down. Please wait.";
  }
}

/**
 * Script Generation for Manga Scenes.
 */
export async function generateMangaScript(prompt: string, genre: string, mood: string, charName?: string): Promise<string> {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a professional manga script for: ${prompt}. Genre: ${genre}, Mood: ${mood}${charName ? `, Featuring: ${charName}` : ''}. Output the script in panels.`,
    });
    return response.text || "Script generation failed.";
  } catch {
    return "Error generating script.";
  }
}

/**
 * MASTER PANEL GENERATION: Injects DNA and Style for high-fidelity outputs.
 */
export async function generateMasterPanel(params: {
  prompt: string,
  style: string,
  isPro: boolean,
  character?: any
}): Promise<string | null> {
  const ai = getAI();
  const model = params.isPro ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';

  const dnaContext = params.character
    ? `[CHARACTER DNA ACTIVE: ${params.character.name}] Face & Body: ${params.character.dna.faceSignature}. Visual Palette: ${params.character.dna.colorPalette.join(', ')}. Style Consistency: ${params.character.dna.styleSeed}.`
    : "";

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [{ text: `MANGA_ENGINE_V3: ${params.style} aesthetic. SCENE_PROMPT: ${params.prompt}. ${dnaContext} Masterwork, 8k, sharp lineart, screentones, professional cinematic composition.` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "9:16",
          ...(params.isPro ? { imageSize: "2K" } : {})
        }
      }
    });
    const part = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
    return part ? `data:image/png;base64,${part.inlineData.data}` : null;
  } catch (error: any) {
    if (error.message?.includes("entity was not found")) throw error;
    return null;
  }
}

/**
 * NEURAL RECOMMENDATIONS: Personalized content discovery using history grounding.
 */
export async function getNeuralRecommendations(context: User | string[]): Promise<string[]> {
  const ai = getAI();
  try {
    let history = "";
    if (Array.isArray(context)) {
      history = context.join(', ');
    } else {
      history = context.creationHistory?.length > 0 ? context.creationHistory.join(', ') : "fresh user, suggest trending themes";
    }
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User History: ${history}. Based on this, suggest 5 viral and unique manga titles for future projects. Return only a JSON array of strings.`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "[]");
  } catch { return ["Neon Ronin", "Spirit Hackers"]; }
}

/**
 * TRENDING INSIGHTS: Google Search grounded anime industry trends.
 */
export async function getTrendingMangaNews(): Promise<{ title: string, url: string, summary: string }[]> {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Search for today's top trending anime and manga industry announcements, new season releases, and studio news. Summarize each in one sentence.",
      config: {
        tools: [{ googleSearch: {} }],
      }
    });
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const summaryText = response.text || "";

    return chunks
      .filter((c: any) => c.web)
      .map((c: any, i: number) => ({
        title: c.web.title || "Trending Update",
        url: c.web.uri || "#",
        summary: summaryText.split('\n')[i] || "Click to see more detail on this breaking update."
      }))
      .slice(0, 4);
  } catch { return []; }
}

/**
 * CINEMATIC VEO ANIMATION: High-quality motion generation.
 */
export async function generateAniPanel(imageUri: string, prompt: string): Promise<string | null> {
  const ai = getAI();
  try {
    const base64Data = imageUri.split(',')[1];
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: `Subtle anime motion, dynamic background movement, hair swaying, cinematic lighting shift, ${prompt}`,
      image: { imageBytes: base64Data, mimeType: 'image/png' },
      config: { numberOfVideos: 1, resolution: '720p', aspectRatio: '9:16' }
    });
    while (!operation.done) {
      await new Promise(r => setTimeout(r, 10000));
      operation = await ai.operations.getVideosOperation({ operation });
    }
    const res = await fetch(`${operation.response?.generatedVideos?.[0]?.video?.uri}&key=${process.env.API_KEY}`);
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch { return null; }
}

/**
 * MULTI-SPEAKER TTS: Cinematic audio narration.
 */
export async function generateCinematicAudio(text: string, mood: string, emotion: 'aggressive' | 'stoic' | 'joyful' | 'fearful' = 'stoic'): Promise<string | null> {
  const ai = getAI();
  try {
    const emotionPrompt = {
      'aggressive': 'Generate a high-intensity, gravelly, and commanding voice.',
      'stoic': 'Generate a calm, deep, and measured narrator voice.',
      'joyful': 'Generate a bright, energetic, and rhythmic voice.',
      'fearful': 'Generate a shaky, high-pitched, and rapid-fire voice.'
    }[emotion];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `[EMOTION: ${emotion}] ${emotionPrompt}. Narrate this manga panel: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: emotion === 'aggressive' ? 'Fenrir' : 'Kore' }
          }
        }
      }
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || null;
  } catch { return null; }
}

/**
 * Neural Voice generation (Used in Reader)
 */
export async function generateNeuralVoice(text: string): Promise<string | null> {
  return generateCinematicAudio(text, "Epic");
}

export async function getMultiversalAsset(assetId: string): Promise<any> {
  // Simulates pulling a high-fidelity asset from another dimension (project)
  return { id: assetId, status: 'Manifested', fidelity: 1.8 };
}

export async function simulateCoArchitect(script: string): Promise<string> {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the Co-Architect 'Vesper'. Review this script fragment: "${script.substring(0, 300)}". Provide one sentence of cryptic, high-level creative advice or a plot twist suggestion.`,
    });
    return response.text || "Synchronizing with Vesper...";
  } catch { return "Watching your manifest..."; }
}

export async function enhancePrompt(prompt: string, style: string): Promise<string> {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Enhance for AI Image Generation in ${style} style: "${prompt}". Be highly descriptive, mention lighting, composition, and manga-specific technical details like screentones or line weights. Text only.`,
    });
    return response.text || prompt;
  } catch { return prompt; }
}

export async function generateCharacterAvatar(traits: any): Promise<string | null> {
  const ai = getAI();
  try {
    const prompt = `Anime character headshot, ${traits.hair} hair, ${traits.eyes} eyes, wearing ${traits.outfit}, ${traits.archetype} archetype, centered, professional line art.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: "1:1" } }
    });
    const part = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
    return part ? `data:image/png;base64,${part.inlineData.data}` : null;
  } catch { return null; }
}
