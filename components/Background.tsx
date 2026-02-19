
import React from 'react';

interface BackgroundProps {
    isLoading: boolean;
}

export const Background: React.FC<BackgroundProps> = ({ isLoading }) => {
    const particles = Array.from({ length: 30 });

    return (
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden perspective-container">
            {/* Grid Floor */}
            <div
                className="absolute bottom-0 left-0 right-0 h-1/2 bg-transparent"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, rgba(0, 255, 255, 0.2) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(0, 255, 255, 0.2) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                    transform: 'rotateX(75deg)',
                    transformOrigin: 'bottom center',
                    opacity: 0.5,
                }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

            {/* AI Core Orb */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 rounded-full transition-all duration-1000 ${isLoading ? 'scale-125' : 'scale-100'}`}>
                <div 
                    className={`absolute inset-0 rounded-full bg-cyan-500/10 blur-2xl animate-pulse ${isLoading ? 'animation-duration-500' : 'animation-duration-3000'}`}
                ></div>
                <div 
                    className={`absolute inset-2 rounded-full border border-cyan-400/30 animate-spin ${isLoading ? 'animate-ping' : ''}`}
                    style={{ animationDuration: isLoading ? '1s' : '15s', animationDirection: 'reverse' }}
                ></div>
                <div 
                    className={`absolute inset-4 rounded-full border-2 border-cyan-400/50 animate-spin ${isLoading ? 'animate-ping' : ''}`}
                    style={{ animationDuration: isLoading ? '0.8s' : '10s' }}
                ></div>
                 <div
                    className={`absolute inset-0 rounded-full transition-all duration-500`}
                    style={{
                        background: `radial-gradient(circle, rgba(0,255,255,0.3) 0%, rgba(0,0,0,0) 60%)`,
                        animation: `pulse ${isLoading ? '1s' : '5s'} infinite ease-in-out`
                    }}
                ></div>
            </div>

            {/* Floating Particles */}
            {particles.map((_, i) => {
                const size = Math.random() * 3 + 1;
                const duration = Math.random() * 20 + 15;
                const delay = Math.random() * -20;
                return (
                    <div
                        key={i}
                        className="absolute rounded-full bg-cyan-400/50"
                        style={{
                            width: `${size}px`,
                            height: `${size}px`,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animation: `particle-float ${duration}s ease-in-out ${delay}s infinite`,
                            filter: `blur(${size < 2 ? 1 : 0}px)`
                        }}
                    ></div>
                );
            })}
        </div>
    );
};
