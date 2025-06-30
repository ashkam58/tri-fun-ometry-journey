
import React, { useEffect, useState } from 'react';

interface TriangleAnatomySlideProps {
  setAudioUrl: (url: string | null) => void;
}

const TriangleAnatomySlide: React.FC<TriangleAnatomySlideProps> = ({ setAudioUrl }) => {
  const [highlightedPart, setHighlightedPart] = useState<string | null>(null);
  const [showLabels, setShowLabels] = useState(false);

  useEffect(() => {
    setAudioUrl('/audio/anatomy.mp3');
    
    // Show labels after a delay
    setTimeout(() => setShowLabels(true), 1500);
    
    // Cycle through highlighting different parts
    const parts = ['hypotenuse', 'opposite', 'adjacent'];
    parts.forEach((part, index) => {
      setTimeout(() => {
        setHighlightedPart(part);
      }, 3000 + (index * 1500));
    });
  }, [setAudioUrl]);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-12">
      {/* Title */}
      <div className="animate-fade-in-down">
        <h1 className="text-4xl md:text-6xl font-poppins font-bold text-white mb-4">
          Meet the Triangle Family
        </h1>
        <p className="text-xl md:text-2xl font-lora text-purple-200">
          Every side has a name and a special role to play
        </p>
      </div>

      {/* Interactive Triangle */}
      <div className="relative flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-16">
        {/* Triangle SVG */}
        <div className="relative">
          <svg
            viewBox="0 0 400 300"
            className="w-80 h-60 md:w-96 md:h-72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Triangle */}
            <path
              d="M80 220 L320 220 L320 80 Z"
              stroke="white"
              strokeWidth="3"
              fill="rgba(255,255,255,0.1)"
            />
            
            {/* Right Angle Indicator */}
            <path
              d="M300 220 L300 200 L320 200"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />

            {/* Hypotenuse (highlighted when active) */}
            <path
              d="M80 220 L320 80"
              stroke={highlightedPart === 'hypotenuse' ? '#ef4444' : 'white'}
              strokeWidth={highlightedPart === 'hypotenuse' ? '5' : '3'}
              className={highlightedPart === 'hypotenuse' ? 'animate-pulse' : ''}
            />

            {/* Opposite Side */}
            <path
              d="M320 80 L320 220"
              stroke={highlightedPart === 'opposite' ? '#22c55e' : 'white'}
              strokeWidth={highlightedPart === 'opposite' ? '5' : '3'}
              className={highlightedPart === 'opposite' ? 'animate-pulse' : ''}
            />

            {/* Adjacent Side */}
            <path
              d="M80 220 L320 220"
              stroke={highlightedPart === 'adjacent' ? '#3b82f6' : 'white'}
              strokeWidth={highlightedPart === 'adjacent' ? '5' : '3'}
              className={highlightedPart === 'adjacent' ? 'animate-pulse' : ''}
            />

            {/* Labels */}
            {showLabels && (
              <>
                <text x="200" y="60" textAnchor="middle" className="fill-red-400 font-poppins font-bold text-lg">
                  Hypotenuse
                </text>
                <text x="340" y="150" textAnchor="start" className="fill-green-400 font-poppins font-bold text-lg">
                  Opposite
                </text>
                <text x="200" y="245" textAnchor="middle" className="fill-blue-400 font-poppins font-bold text-lg">
                  Adjacent
                </text>
                <text x="40" y="150" textAnchor="middle" className="fill-yellow-400 font-poppins font-bold text-lg">
                  θ
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Side Explanations */}
        <div className="space-y-6 max-w-md">
          <div className={`p-4 bg-red-500/20 backdrop-blur-sm rounded-xl border border-red-500/30 transition-all duration-500 ${
            highlightedPart === 'hypotenuse' ? 'scale-105 shadow-lg shadow-red-500/20' : ''
          }`}>
            <h3 className="text-xl font-poppins font-bold text-red-400 mb-2">Hypotenuse</h3>
            <p className="text-white font-lora">The longest side, always opposite the right angle</p>
          </div>

          <div className={`p-4 bg-green-500/20 backdrop-blur-sm rounded-xl border border-green-500/30 transition-all duration-500 ${
            highlightedPart === 'opposite' ? 'scale-105 shadow-lg shadow-green-500/20' : ''
          }`}>
            <h3 className="text-xl font-poppins font-bold text-green-400 mb-2">Opposite</h3>
            <p className="text-white font-lora">The side across from your angle of interest</p>
          </div>

          <div className={`p-4 bg-blue-500/20 backdrop-blur-sm rounded-xl border border-blue-500/30 transition-all duration-500 ${
            highlightedPart === 'adjacent' ? 'scale-105 shadow-lg shadow-blue-500/20' : ''
          }`}>
            <h3 className="text-xl font-poppins font-bold text-blue-400 mb-2">Adjacent</h3>
            <p className="text-white font-lora">The side next to your angle of interest</p>
          </div>
        </div>
      </div>

      {/* Memory Tip */}
      <div className="animate-fade-in-down animation-delay-1000">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
          <p className="text-lg font-lora text-purple-100 italic">
            💡 Remember: The hypotenuse is always the star of the show - it's the longest and most important!
          </p>
        </div>
      </div>
    </div>
  );
};

export default TriangleAnatomySlide;
