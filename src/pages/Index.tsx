
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TitleSlide from '../components/slides/TitleSlide';
import ObjectivesSlide from '../components/slides/ObjectivesSlide';
import BigIdeaSlide from '../components/slides/BigIdeaSlide';
import MagicChantSlide from '../components/slides/MagicChantSlide';
import TriangleAnatomySlide from '../components/slides/TriangleAnatomySlide';
import PracticeGameSlide from '../components/slides/PracticeGameSlide';
import HireMe from '../components/slides/HireMe';
import AudioControls from '../components/AudioControls';

const slides = [
  { component: TitleSlide, title: "Welcome" },
  { component: ObjectivesSlide, title: "Learning Objectives" },
  { component: BigIdeaSlide, title: "The Big Idea" },
  { component: TriangleAnatomySlide, title: "Triangle Anatomy" },
  { component: MagicChantSlide, title: "SOH CAH TOA" },
  { component: PracticeGameSlide, title: "Practice Game" },
  { component: HireMe, title: "Hire Me" },
];

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const nextSlide = () => {
    if (currentSlide === slides.length - 1) {
      setCurrentSlide(0);
      setAudioUrl(null);
    } else {
      setCurrentSlide(currentSlide + 1);
      setAudioUrl(null); // Reset audio when changing slides
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      setAudioUrl(null); // Reset audio when changing slides
    }
  };

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 flex flex-col">
      {/* Header */}
      <header className="w-full px-6 py-4 flex justify-between items-center text-white">
        <div className="flex items-center space-x-2">
          <span className="text-lg">✨</span>
          <span className="font-poppins font-light text-sm md:text-base">
            ASHKAM INTELLIGENCE STUDIOS
          </span>
        </div>
        <div className="font-poppins text-sm md:text-base">
          Slide {currentSlide + 1} of {slides.length}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-6xl h-full">
          <CurrentSlideComponent setAudioUrl={setAudioUrl} />
        </div>
      </main>

      {/* Navigation */}
      <nav className="w-full px-6 py-6 flex justify-between items-center">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-poppins font-medium transition-all duration-200 ${
            currentSlide === 0
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-purple-600 text-white hover:bg-purple-700 hover:scale-105'
          }`}
        >
          <ChevronLeft size={20} />
          <span>Back</span>
        </button>

        <button
          onClick={nextSlide}
          className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-poppins font-medium hover:bg-indigo-700 hover:scale-105 transition-all duration-200"
        >
          <span>{currentSlide === slides.length - 1 ? 'Start again' : 'Next'}</span>
          <ChevronRight size={20} />
        </button>
      </nav>

      {/* Audio Controls */}
      <AudioControls audioUrl={audioUrl} />
    </div>
  );
};

export default Index;
