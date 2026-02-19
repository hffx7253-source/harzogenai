
import { GoogleGenAI, GenerateContentResponse, Part } from "@google/genai";
import type { GenerationOptions, Mode } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_MAP = {
    'Standard': 'gemini-2.5-flash-image',
    'HD': 'gemini-3-pro-image-preview',
};

export const fileToGenerativePart = async (file: File): Promise<Part> => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
    });
    return {
        inlineData: {
            data: await base64EncodedDataPromise,
            mimeType: file.type,
        },
    };
};

export const generateImage = async (
    options: GenerationOptions,
    mode: Mode,
    imagePart: Part | null
): Promise<GenerateContentResponse> => {
    
    const { prompt, negativePrompt, style, aspectRatio, quality } = options;

    const modelName = MODEL_MAP[quality] || 'gemini-2.5-flash-image';

    let fullPrompt = prompt;
    if (style !== 'None') {
        fullPrompt = `${prompt}, in the style of ${style}`;
    }
    if (negativePrompt) {
        fullPrompt += `. Avoid the following: ${negativePrompt}.`;
    }

    const parts: Part[] = [{ text: fullPrompt }];

    if (mode === 'image-to-image' && imagePart) {
        // For I2I, Gemini prefers the image first in the array.
        parts.unshift(imagePart);
    }
    
    const response = await ai.models.generateContent({
        model: modelName,
        contents: { parts },
        config: {
            imageConfig: {
                aspectRatio: aspectRatio
            }
        }
    });

    return response;
};
