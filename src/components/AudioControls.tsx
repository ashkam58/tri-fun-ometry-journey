
import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, FileText } from 'lucide-react';

interface AudioControlsProps {
  audioUrl: string | null;
}

const AudioControls: React.FC<AudioControlsProps> = ({ audioUrl }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [audioUrl]);

  const togglePlay = () => {
    if (!audioRef.current || !audioUrl) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleAudioEnd = () => {
    setIsPlaying(false);
  };

  if (!audioUrl) {
    return null;
  }

  return (
    <div className="fixed bottom-20 right-4 flex items-center space-x-2 z-10">
      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={audioUrl}
        onEnded={handleAudioEnd}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {/* Transcript Button */}
      <button
        onClick={() => setShowTranscript(!showTranscript)}
        className="p-3 bg-white/20 backdrop-blur-sm text-white rounded-full border border-white/30 hover:bg-white/30 transition-all duration-200 hover:scale-105"
        title="Show Transcript"
      >
        <FileText size={20} />
      </button>

      {/* Play/Pause Button */}
      <button
        onClick={togglePlay}
        className={`p-4 rounded-full border border-white/30 backdrop-blur-sm transition-all duration-200 hover:scale-105 ${
          isPlaying 
            ? 'bg-red-500/80 text-white hover:bg-red-600/80' 
            : 'bg-green-500/80 text-white hover:bg-green-600/80'
        }`}
        title={isPlaying ? 'Pause Audio' : 'Play Audio'}
      >
        {isPlaying ? <Pause size={24} /> : <Play size={24} />}
      </button>

      {/* Audio Indicator */}
      {isPlaying && (
        <div className="flex items-center space-x-1">
          <Volume2 size={16} className="text-white" />
          <div className="flex space-x-1">
            {[1, 2, 3].map((bar) => (
              <div
                key={bar}
                className="w-1 bg-white rounded-full animate-pulse"
                style={{
                  height: `${8 + bar * 4}px`,
                  animationDelay: `${bar * 0.1}s`
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Transcript Popup */}
      {showTranscript && (
        <div className="absolute bottom-full right-0 mb-4 w-80 bg-white/95 backdrop-blur-sm rounded-lg border border-white/30 p-4 shadow-2xl">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-poppins font-semibold text-gray-800">Audio Transcript</h4>
            <button
              onClick={() => setShowTranscript(false)}
              className="text-gray-600 hover:text-gray-800"
            >
              ×
            </button>
          </div>
          <p className="text-sm font-lora text-gray-700 leading-relaxed">
            Audio transcript would appear here for accessibility compliance.
          </p>
        </div>
      )}
    </div>
  );
};

export default AudioControls;
