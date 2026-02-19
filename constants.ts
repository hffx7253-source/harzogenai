
import type { GenerationOptions, AspectRatio, Quality, Style } from './types';

export const ASPECT_RATIOS: AspectRatio[] = ['1:1', '16:9', '9:16', '4:3', '3:4'];
export const QUALITIES: Quality[] = ['Standard', 'HD'];
export const STYLES: Style[] = ['None', 'Photorealistic', 'Anime', 'Digital Art', 'Cyberpunk', '3D Render', 'Cinematic'];

export const DEFAULT_OPTIONS: GenerationOptions = {
    prompt: '',
    negativePrompt: '',
    style: 'None',
    aspectRatio: '1:1',
    quality: 'Standard',
    strength: 75,
    uploadedImage: null,
};

export const EXAMPLE_PROMPTS: readonly string[] = [
    "A hyper-realistic 4K photo of a cyborg fox in a rain-soaked neon-lit alleyway of a futuristic city, intricate details, glowing eyes.",
    "An oil painting of a majestic ancient library inside a giant, hollowed-out tree, shafts of light filtering through the leaves, books floating in the air.",
    "A cute, fluffy, bioluminescent creature resembling a cat-owl hybrid, sitting on a glowing mushroom in an enchanted forest, whimsical, fantasy art.",
    "Sleek, minimalist product design for a floating armchair, using chrome and white leather, featured in an architectural magazine, studio lighting.",
    "A 3D render of a complex steampunk clockwork heart, gears and cogs turning, emitting a soft golden glow, intricate and detailed.",
    "Pixel art of a serene mountain landscape at sunset, with a cozy cabin by a lake, 8-bit, retro gaming style.",
    "A cinematic shot from a sci-fi movie of an astronaut discovering an alien artifact on Mars, dramatic lighting, vast desolate landscape, sense of awe."
];
