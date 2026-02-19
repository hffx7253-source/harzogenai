
import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="py-4 px-4 md:px-8 bg-black/30 backdrop-blur-sm border-b border-cyan-400/20 sticky top-0 z-50">
            <div className="container mx-auto">
                <h1 className="text-2xl md:text-3xl font-bold text-white tracking-widest uppercase">
                    Harzo <span className="text-cyan-400">Gen AI</span>
                </h1>
                <p className="text-sm text-cyan-300/70">Design Reality.</p>
            </div>
        </header>
    );
};
