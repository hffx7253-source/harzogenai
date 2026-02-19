
import React, { useState, useEffect } from 'react';
import { DownloadIcon, RefreshCwIcon, ClipboardIcon, Share2Icon } from './Icons';

interface GeneratorOutputProps {
    isLoading: boolean;
    generatedImage: string | null;
    error: string | null;
    prompt: string;
    onRegenerate: () => void;
}

const Placeholder: React.FC = () => (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
        <div className="w-24 h-24 bg-cyan-500/10 rounded-full flex items-center justify-center border-2 border-dashed border-cyan-400/30 mb-4">
            <svg className="w-12 h-12 text-cyan-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
        </div>
        <h3 className="text-xl font-semibold text-white">Your creation will appear here</h3>
        <p className="text-gray-400 mt-2">Enter a prompt and click 'Generate' to begin.</p>
    </div>
);

const loadingTexts = [
    "Initializing AI core...",
    "Parsing neuro-linguistic prompt...",
    "Allocating quantum compute cycles...",
    "Weaving digital threads...",
    "Conjuring pixels from the ether...",
    "Rendering final image...",
];

const LoadingState: React.FC = () => {
    const [currentText, setCurrentText] = useState(loadingTexts[0]);

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            index = (index + 1) % loadingTexts.length;
            setCurrentText(loadingTexts[index]);
        }, 2000); // Change text every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-24 h-24 mb-4">
                <div className="w-full h-full border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h3 className="text-xl font-semibold text-white transition-opacity duration-500">{currentText}</h3>
            <p className="text-gray-400 mt-2">Your vision is materializing. Please wait.</p>
        </div>
    );
};


const ErrorState: React.FC<{ message: string }> = ({ message }) => (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-red-500/50 rounded-lg">
        <svg className="w-16 h-16 text-red-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <h3 className="text-xl font-semibold text-red-400">Generation Failed</h3>
        <p className="text-gray-400 mt-2 max-w-md">{message}</p>
    </div>
);

export const GeneratorOutput: React.FC<GeneratorOutputProps> = ({ isLoading, generatedImage, error, prompt, onRegenerate }) => {
    const [copied, setCopied] = useState(false);

    const handleCopyPrompt = () => {
        if (!prompt) return;
        navigator.clipboard.writeText(prompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        if (!generatedImage) return;
        const link = document.createElement('a');
        link.href = generatedImage;
        link.download = `harzo-ai-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="w-full aspect-square bg-black/30 backdrop-blur-lg border border-cyan-400/20 rounded-2xl shadow-2xl shadow-cyan-500/10 flex items-center justify-center relative overflow-hidden">
            {isLoading && <LoadingState />}
            {!isLoading && error && <ErrorState message={error} />}
            {!isLoading && !error && !generatedImage && <Placeholder />}
            {!isLoading && !error && generatedImage && (
                <>
                    <img src={generatedImage} alt={prompt || "Generated AI image"} className="w-full h-full object-contain animate-fade-in" />
                    <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-md p-3 rounded-lg flex items-center justify-between gap-2">
                        <p className="text-xs text-gray-300 truncate flex-1" title={prompt}>{prompt}</p>
                        <div className="flex items-center gap-1 flex-shrink-0">
                            <button onClick={handleDownload} title="Download" className="p-2 rounded-full bg-white/10 hover:bg-cyan-500/50 transition-colors"><DownloadIcon className="w-4 h-4" /></button>
                            <button onClick={onRegenerate} title="Regenerate" className="p-2 rounded-full bg-white/10 hover:bg-cyan-500/50 transition-colors"><RefreshCwIcon className="w-4 h-4" /></button>
                            <button onClick={handleCopyPrompt} title="Copy Prompt" className="p-2 rounded-full bg-white/10 hover:bg-cyan-500/50 transition-colors">
                                {copied ? <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> : <ClipboardIcon className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};
