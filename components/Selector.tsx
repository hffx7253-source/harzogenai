
import React from 'react';

interface SelectorProps<T extends string> {
    label: string;
    value: T;
    options: readonly T[];
    onChange: (value: T) => void;
}

export const Selector = <T extends string>({ label, value, options, onChange }: SelectorProps<T>) => {
    return (
        <div>
            <label className="block text-sm font-medium text-cyan-300 mb-1">{label}</label>
            <div className="relative">
                <select
                    value={value}
                    onChange={(e) => onChange(e.target.value as T)}
                    className="w-full bg-black/30 border border-cyan-400/30 rounded-lg p-2 appearance-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300"
                >
                    {options.map((option) => (
                        <option key={option} value={option} className="bg-gray-800 text-white">
                            {option}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path>
                    </svg>
                </div>
            </div>
        </div>
    );
};
