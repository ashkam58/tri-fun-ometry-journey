
import React, { useEffect } from 'react';

interface TitleSlideProps {
  setAudioUrl: (url: string | null) => void;
}

const TitleSlide: React.FC<TitleSlideProps> = ({ setAudioUrl }) => {
  useEffect(() => {
    // Set audio for this slide
    setAudioUrl('/audio/welcome.mp3'); // This would be the actual audio file
  }, [setAudioUrl]);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
      {/* Main Title with Gradient */}
      <div className="space-y-4 animate-fade-in-down">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-poppins font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent leading-tight">
          Tri-Fun-ometry
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl font-lora font-light text-purple-200 animate-fade-in-down animation-delay-300">
          A Hands-On Adventure into Angles and Ratios
        </p>
      </div>

      {/* Animated Triangle */}
      <div className="relative w-48 h-48 md:w-64 md:h-64 animate-fade-in-down animation-delay-600">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full animate-triangle-pulse"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Right Triangle */}
          <path
            d="M50 150 L150 150 L150 50 Z"
            stroke="url(#triangleGradient)"
            strokeWidth="3"
            fill="url(#triangleFill)"
            className="drop-shadow-lg"
          />
          
          {/* Right Angle Indicator */}
          <path
            d="M130 150 L130 130 L150 130"
            stroke="url(#triangleGradient)"
            strokeWidth="2"
            fill="none"
          />
          
          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="triangleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
            <linearGradient id="triangleFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#ec4899" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Subtitle */}
      <p className="text-lg md:text-xl font-lora text-purple-100 max-w-2xl animate-fade-in-down animation-delay-900">
        Welcome to an interactive learning experience designed to make trigonometry fun and accessible!
      </p>
    </div>
  );
};

export default TitleSlide;
