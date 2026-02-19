
import React from 'react';
import type { Mode, GenerationOptions } from '../types';
import { ASPECT_RATIOS, QUALITIES, STYLES, EXAMPLE_PROMPTS } from '../constants';
import { ImageUploader } from './ImageUploader';
import { Slider } from './Slider';
import { Selector } from './Selector';
import { SparklesIcon, PhotoIcon } from './Icons';

interface ControlPanelProps {
    mode: Mode;
    setMode: (mode: Mode) => void;
    options: GenerationOptions;
    onOptionChange: <K extends keyof GenerationOptions>(key: K, value: GenerationOptions[K]) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ mode, setMode, options, onOptionChange, onGenerate, isLoading }) => {
    
    const handleGetIdea = () => {
        const randomIndex = Math.floor(Math.random() * EXAMPLE_PROMPTS.length);
        onOptionChange('prompt', EXAMPLE_PROMPTS[randomIndex]);
    };
    
    return (
        <div className="bg-gray-900/50 backdrop-blur-xl border border-cyan-400/20 rounded-2xl shadow-2xl shadow-cyan-500/10 p-6 space-y-6 transition-all duration-500 preserve-3d rotate-3d-on-hover">
            {/* Mode Tabs */}
            <div className="grid grid-cols-2 gap-2 bg-black/30 p-1 rounded-lg">
                <button
                    onClick={() => setMode('text-to-image')}
                    className={`px-4 py-2 text-sm font-semibold rounded-md transition-all duration-300 flex items-center justify-center gap-2 ${mode === 'text-to-image' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30' : 'text-gray-300 hover:bg-white/10'}`}
                >
                    <SparklesIcon className="w-4 h-4" /> Text-to-Image
                </button>
                <button
                    onClick={() => setMode('image-to-image')}
                    className={`px-4 py-2 text-sm font-semibold rounded-md transition-all duration-300 flex items-center justify-center gap-2 ${mode === 'image-to-image' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30' : 'text-gray-300 hover:bg-white/10'}`}
                >
                    <PhotoIcon className="w-4 h-4" /> Image-to-Image
                </button>
            </div>

            {mode === 'image-to-image' && (
                <ImageUploader 
                    file={options.uploadedImage}
                    onFileChange={(file) => onOptionChange('uploadedImage', file)}
                />
            )}

            {/* Prompt Inputs */}
            <div>
                 <div className="flex justify-between items-center mb-1">
                    <label htmlFor="prompt" className="block text-sm font-medium text-cyan-300">Prompt</label>
                    <button onClick={handleGetIdea} className="text-xs text-cyan-400 hover:text-cyan-200 transition-colors duration-300 font-semibold">Get Ideas ✨</button>
                </div>
                <textarea
                    id="prompt"
                    rows={4}
                    value={options.prompt}
                    onChange={(e) => onOptionChange('prompt', e.target.value)}
                    placeholder="A neon hologram of a cat driving a sports car..."
                    className="w-full bg-black/30 border border-cyan-400/30 rounded-lg p-2 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300"
                />
            </div>
            <div>
                <label htmlFor="negative-prompt" className="block text-sm font-medium text-cyan-300 mb-1">Negative Prompt</label>
                <textarea
                    id="negative-prompt"
                    rows={2}
                    value={options.negativePrompt}
                    onChange={(e) => onOptionChange('negativePrompt', e.target.value)}
                    placeholder="blurry, low quality, cartoonish"
                    className="w-full bg-black/30 border border-cyan-400/30 rounded-lg p-2 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300"
                />
            </div>

            {/* Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Selector label="Style" value={options.style} options={STYLES} onChange={(v) => onOptionChange('style', v)} />
                <Selector label="Aspect Ratio" value={options.aspectRatio} options={ASPECT_RATIOS} onChange={(v) => onOptionChange('aspectRatio', v)} />
            </div>
            <div>
                 <Selector label="Quality" value={options.quality} options={QUALITIES} onChange={(v) => onOptionChange('quality', v)} />
                 {options.quality === 'Standard' && <p className="text-xs text-gray-400 mt-1 pl-1">Faster generation, good for rapid concepts.</p>}
                 {options.quality === 'HD' && <p className="text-xs text-gray-400 mt-1 pl-1">Highest detail and accuracy, takes longer to generate.</p>}
            </div>

            {mode === 'image-to-image' && (
                <Slider 
                    label="Strength"
                    value={options.strength}
                    onChange={(v) => onOptionChange('strength', v)}
                    min={0}
                    max={100}
                />
            )}
            
            {/* Generate Button */}
            <button
                onClick={onGenerate}
                disabled={isLoading || !options.prompt || (mode === 'image-to-image' && !options.uploadedImage)}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100 flex items-center justify-center gap-2"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                    </>
                ) : (
                    <>
                        <SparklesIcon className="w-5 h-5"/> Generate
                    </>
                )}
            </button>
        </div>
    );
};
