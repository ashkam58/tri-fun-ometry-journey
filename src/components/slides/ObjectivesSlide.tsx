
import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

interface ObjectivesSlideProps {
  setAudioUrl: (url: string | null) => void;
}

const objectives = [
  "Identify the sides of a right-angle triangle",
  "Understand the magic chant: SOH CAH TOA",
  "Play a game to find a triangle's missing side"
];

const ObjectivesSlide: React.FC<ObjectivesSlideProps> = ({ setAudioUrl }) => {
  const [visibleObjectives, setVisibleObjectives] = useState<boolean[]>([]);

  useEffect(() => {
    setAudioUrl('/audio/objectives.mp3');
    
    // Animate objectives appearing one by one
    objectives.forEach((_, index) => {
      setTimeout(() => {
        setVisibleObjectives(prev => {
          const newVisible = [...prev];
          newVisible[index] = true;
          return newVisible;
        });
      }, (index + 1) * 800);
    });
  }, [setAudioUrl]);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-12">
      {/* Title */}
      <div className="animate-fade-in-down">
        <h1 className="text-4xl md:text-6xl font-poppins font-bold text-white mb-4">
          Your Mission, Should You Choose to Accept It...
        </h1>
        <p className="text-xl md:text-2xl font-lora text-purple-200">
          By the end of this adventure, you'll be a true Triangle Detective!
        </p>
      </div>

      {/* Objectives List */}
      <div className="space-y-6 max-w-4xl">
        {objectives.map((objective, index) => (
          <div
            key={index}
            className={`flex items-center space-x-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 transition-all duration-500 ${
              visibleObjectives[index] 
                ? 'opacity-100 translate-x-0 animate-fade-in-right' 
                : 'opacity-0 -translate-x-8'
            }`}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
              <Check size={20} className="text-white" />
            </div>
            <p className="text-lg md:text-xl font-lora text-white flex-1 text-left">
              {objective}
            </p>
          </div>
        ))}
      </div>

      {/* Motivational Message */}
      <div className="animate-fade-in-down animation-delay-1000">
        <p className="text-lg font-lora text-purple-100 max-w-2xl">
          Ready to unlock the secrets of triangles? Let's meet our mathematical cast of characters!
        </p>
      </div>
    </div>
  );
};

export default ObjectivesSlide;
