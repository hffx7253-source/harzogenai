
import React from 'react';

interface SliderProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
}

export const Slider: React.FC<SliderProps> = ({ label, value, onChange, min = 0, max = 100, step = 1 }) => {
    return (
        <div>
            <div className="flex justify-between items-center mb-1">
                <label className="text-sm font-medium text-cyan-300">{label}</label>
                <span className="text-sm font-mono px-2 py-0.5 bg-black/30 rounded">{value}</span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-black/30 rounded-lg appearance-none cursor-pointer"
                style={{
                  '--thumb-color': '#22d3ee', // cyan-400
                }}
            />
        </div>
    );
};
