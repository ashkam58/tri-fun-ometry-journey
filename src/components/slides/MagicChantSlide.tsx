
import React, { useEffect, useState } from 'react';

interface MagicChantSlideProps {
  setAudioUrl: (url: string | null) => void;
}

const chantCards = [
  {
    title: "SOH",
    formula: "Sine = Opposite / Hypotenuse",
    color: "from-red-500 to-pink-500",
    bgColor: "bg-red-500/20"
  },
  {
    title: "CAH", 
    formula: "Cosine = Adjacent / Hypotenuse",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/20"
  },
  {
    title: "TOA",
    formula: "Tangent = Opposite / Adjacent", 
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/20"
  }
];

const MagicChantSlide: React.FC<MagicChantSlideProps> = ({ setAudioUrl }) => {
  const [flippedCards, setFlippedCards] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    setAudioUrl('/audio/chant.mp3');
    
    // Flip cards one by one
    chantCards.forEach((_, index) => {
      setTimeout(() => {
        setFlippedCards(prev => {
          const newFlipped = [...prev];
          newFlipped[index] = true;
          return newFlipped;
        });
      }, (index + 1) * 800);
    });
  }, [setAudioUrl]);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-12">
      {/* Title */}
      <div className="animate-fade-in-down">
        <h1 className="text-4xl md:text-6xl font-poppins font-bold text-white mb-4">
          The Secret Chant
        </h1>
        <h2 className="text-3xl md:text-5xl font-poppins font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
          SOH CAH TOA
        </h2>
        <p className="text-xl md:text-2xl font-lora text-purple-200 mt-4">
          The key to unlocking any triangle mystery!
        </p>
      </div>

      {/* Chant Cards */}
      <div className="flex flex-col lg:flex-row items-center justify-center space-y-6 lg:space-y-0 lg:space-x-8">
        {chantCards.map((card, index) => (
          <div
            key={index}
            className={`relative w-64 h-48 transition-all duration-700 transform-gpu ${
              flippedCards[index] ? 'scale-100 opacity-100' : 'scale-75 opacity-50'
            }`}
            style={{ 
              transformStyle: 'preserve-3d',
              animationDelay: `${index * 0.2}s`
            }}
          >
            <div className={`absolute inset-0 ${card.bgColor} backdrop-blur-sm rounded-xl border border-white/20 p-6 flex flex-col items-center justify-center text-center shadow-2xl hover:scale-105 transition-transform duration-200`}>
              <h3 className={`text-4xl font-poppins font-bold bg-gradient-to-r ${card.color} bg-clip-text text-transparent mb-4`}>
                {card.title}
              </h3>
              <p className="text-white font-lora text-lg leading-relaxed">
                {card.formula}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Musical Note */}
      <div className="animate-fade-in-down animation-delay-1000">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
          <p className="text-lg font-lora text-purple-100 italic">
            🎵 "SOH, CAH, TOA, let it flow,<br />
            Sine is Opp over Hyp, you know.<br />
            Cosine's Adj over Hyp, that's right,<br />
            Tangent's Opp over Adj, shining bright!" 🎵
          </p>
        </div>
      </div>
    </div>
  );
};

export default MagicChantSlide;
