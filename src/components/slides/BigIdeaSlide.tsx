
import React, { useEffect, useState } from 'react';

interface BigIdeaSlideProps {
  setAudioUrl: (url: string | null) => void;
}

const BigIdeaSlide: React.FC<BigIdeaSlideProps> = ({ setAudioUrl }) => {
  const [showAnimation, setShowAnimation] = useState(false);
  const [showFormula, setShowFormula] = useState(false);

  useEffect(() => {
    setAudioUrl('/audio/bigidea.mp3');
    
    // Trigger animation after component mounts
    setTimeout(() => setShowAnimation(true), 1000);
    setTimeout(() => setShowFormula(true), 3000);
  }, [setAudioUrl]);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-12">
      {/* Title */}
      <div className="animate-fade-in-down">
        <h1 className="text-4xl md:text-6xl font-poppins font-bold text-white mb-4">
          The Triangle Family Rule
        </h1>
        <p className="text-xl md:text-2xl font-lora text-purple-200">
          Every right triangle follows this magical pattern
        </p>
      </div>

      {/* Visual Demonstration */}
      <div className="flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-12">
        {/* a² blocks (3x3 = 9) */}
        <div className="text-center">
          <p className="text-lg font-poppins text-blue-300 mb-4">a² = 9</p>
          <div className={`grid grid-cols-3 gap-1 transition-all duration-1000 ${
            showAnimation ? 'scale-100 opacity-100' : 'scale-50 opacity-50'
          }`}>
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className="w-6 h-6 bg-blue-500 rounded-sm animate-pulse"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>

        {/* Plus Sign */}
        <div className="text-4xl font-poppins text-white">+</div>

        {/* b² blocks (4x4 = 16) */}
        <div className="text-center">
          <p className="text-lg font-poppins text-green-300 mb-4">b² = 16</p>
          <div className={`grid grid-cols-4 gap-1 transition-all duration-1000 delay-500 ${
            showAnimation ? 'scale-100 opacity-100' : 'scale-50 opacity-50'
          }`}>
            {[...Array(16)].map((_, i) => (
              <div
                key={i}
                className="w-6 h-6 bg-green-500 rounded-sm animate-pulse"
                style={{ animationDelay: `${i * 0.05}s` }}
              />
            ))}
          </div>
        </div>

        {/* Equals Sign */}
        <div className="text-4xl font-poppins text-white">=</div>

        {/* c² blocks (5x5 = 25) */}
        <div className="text-center">
          <p className="text-lg font-poppins text-purple-300 mb-4">c² = 25</p>
          <div className={`grid grid-cols-5 gap-1 transition-all duration-1000 delay-1000 ${
            showAnimation ? 'scale-100 opacity-100' : 'scale-50 opacity-50'
          }`}>
            {[...Array(25)].map((_, i) => (
              <div
                key={i}
                className="w-6 h-6 bg-purple-500 rounded-sm animate-pulse"
                style={{ animationDelay: `${i * 0.03}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Formula */}
      {showFormula && (
        <div className="animate-fade-in-down">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-8">
            <p className="text-3xl md:text-4xl font-poppins font-bold text-white">
              a² + b² = c²
            </p>
            <p className="text-lg font-lora text-purple-200 mt-4">
              The Pythagorean Theorem - It's like magic, but it's math!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BigIdeaSlide;
