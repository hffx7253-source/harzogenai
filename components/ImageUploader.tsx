
import React, { useState, useCallback, DragEvent } from 'react';
import { UploadCloudIcon, XIcon } from './Icons';

interface ImageUploaderProps {
    file: File | null;
    onFileChange: (file: File | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ file, onFileChange }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);

    const handleFileChange = useCallback((selectedFile: File | null) => {
        if (selectedFile) {
            onFileChange(selectedFile);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(selectedFile);
        } else {
            onFileChange(null);
            setPreview(null);
        }
    }, [onFileChange]);

    const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };
    
    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileChange(e.dataTransfer.files[0]);
        }
    };
    
    if (preview && file) {
        return (
            <div className="relative group">
                <img src={preview} alt="Preview" className="w-full rounded-lg" />
                <button 
                    onClick={() => handleFileChange(null)}
                    className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <XIcon className="w-5 h-5" />
                </button>
            </div>
        )
    }

    return (
        <div
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`w-full p-6 border-2 border-dashed rounded-lg text-center cursor-pointer transition-colors duration-300 ${isDragging ? 'border-cyan-400 bg-cyan-500/10' : 'border-cyan-400/30 hover:border-cyan-400/70'}`}
        >
            <input
                type="file"
                id="file-upload"
                className="hidden"
                accept="image/*"
                onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
            />
            <label htmlFor="file-upload" className="flex flex-col items-center cursor-pointer">
                <UploadCloudIcon className="w-8 h-8 text-cyan-400/70 mb-2" />
                <p className="font-semibold text-cyan-300">Click to upload or drag & drop</p>
                <p className="text-xs text-gray-400">PNG, JPG, WEBP</p>
            </label>
        </div>
    );
};
