
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Header } from './components/Header';
import { Background } from './components/Background';
import { ControlPanel } from './components/ControlPanel';
import { GeneratorOutput } from './components/GeneratorOutput';
import { generateImage, fileToGenerativePart } from './services/geminiService';
import type { GenerationOptions, Mode } from './types';
import { DEFAULT_OPTIONS } from './constants';

const App: React.FC = () => {
    const [mode, setMode] = useState<Mode>('text-to-image');
    const [options, setOptions] = useState<GenerationOptions>(DEFAULT_OPTIONS);
    const [isLoading, setIsLoading] = useState(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [promptForDisplay, setPromptForDisplay] = useState('');

    const handleOptionsChange = useCallback(<K extends keyof GenerationOptions>(key: K, value: GenerationOptions[K]) => {
        setOptions(prev => ({ ...prev, [key]: value }));
    }, []);

    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);
        setPromptForDisplay(options.prompt);

        try {
            let imagePart = null;
            if (mode === 'image-to-image' && options.uploadedImage) {
                imagePart = await fileToGenerativePart(options.uploadedImage);
            }

            const result = await generateImage(options, mode, imagePart);
            
            // Iterate through parts to find the image data
            let foundImage = false;
            if (result.candidates && result.candidates.length > 0) {
              for (const part of result.candidates[0].content.parts) {
                if (part.inlineData) {
                  const base64Data = part.inlineData.data;
                  setGeneratedImage(`data:${part.inlineData.mimeType};base64,${base64Data}`);
                  foundImage = true;
                  break;
                }
              }
            }

            if (!foundImage) {
               throw new Error("No image was generated. The model may have refused the prompt.");
            }

        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegenerate = () => {
        // Reset image but keep options to regenerate
        setGeneratedImage(null);
        handleGenerate();
    };

    return (
        <div className="min-h-screen bg-black w-full relative overflow-hidden">
            <Background isLoading={isLoading} />
            <div className="relative z-10 flex flex-col min-h-screen">
                <Header />
                <main className="flex-grow container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8 items-start">
                    <div className="w-full lg:w-1/3 xl:w-1/4 flex-shrink-0">
                        <ControlPanel
                            mode={mode}
                            setMode={setMode}
                            options={options}
                            onOptionChange={handleOptionsChange}
                            onGenerate={handleGenerate}
                            isLoading={isLoading}
                        />
                    </div>
                    <div className="w-full lg:w-2/3 xl:w-3/4 flex-grow">
                        <GeneratorOutput
                            isLoading={isLoading}
                            generatedImage={generatedImage}
                            error={error}
                            prompt={promptForDisplay}
                            onRegenerate={handleRegenerate}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
