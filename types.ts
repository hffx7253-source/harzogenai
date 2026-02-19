
export type Mode = 'text-to-image' | 'image-to-image';

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
export type Quality = 'Standard' | 'HD';
export type Style = 'None' | 'Photorealistic' | 'Anime' | 'Digital Art' | 'Cyberpunk' | '3D Render' | 'Cinematic';

export interface GenerationOptions {
    prompt: string;
    negativePrompt: string;
    style: Style;
    aspectRatio: AspectRatio;
    quality: Quality;
    strength: number;
    uploadedImage: File | null;
}
