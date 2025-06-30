
import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface PracticeGameSlideProps {
  setAudioUrl: (url: string | null) => void;
}

interface Question {
  triangle: {
    opposite?: number;
    adjacent?: number;
    hypotenuse?: number;
    angle?: number;
  };
  question: string;
  answers: string[];
  correctAnswer: number;
  operation: 'sine' | 'cosine' | 'tangent';
}

const questions: Question[] = [
  {
    triangle: { opposite: 3, adjacent: 4 },
    question: "What is the length of the hypotenuse?",
    answers: ["5", "7", "3.5", "12"],
    correctAnswer: 0,
    operation: 'sine'
  },
  {
    triangle: { opposite: 6, hypotenuse: 10 },
    question: "What is sin θ?",
    answers: ["0.6", "0.8", "1.2", "0.5"],
    correctAnswer: 0,
    operation: 'sine'
  },
  {
    triangle: { adjacent: 8, hypotenuse: 10 },
    question: "What is cos θ?",
    answers: ["0.6", "0.8", "1.25", "0.5"],
    correctAnswer: 1,
    operation: 'cosine'
  }
];

const PracticeGameSlide: React.FC<PracticeGameSlideProps> = ({ setAudioUrl }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  useEffect(() => {
    setAudioUrl('/audio/practice.mp3');
  }, [setAudioUrl]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setGameComplete(true);
      }
    }, 2000);
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setGameComplete(false);
  };

  if (gameComplete) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center space-y-12">
        <div className="animate-fade-in-down">
          <h1 className="text-4xl md:text-6xl font-poppins font-bold text-white mb-4">
            Game Complete! 🎉
          </h1>
          <p className="text-2xl md:text-3xl font-lora text-purple-200">
            Your Score: {score} out of {questions.length}
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-8">
          <p className="text-xl font-lora text-white mb-6">
            {score === questions.length 
              ? "Perfect! You're a trigonometry master! 🏆" 
              : score >= questions.length / 2 
                ? "Great job! You're getting the hang of it! 👏" 
                : "Keep practicing - you'll get there! 💪"}
          </p>
          
          <button
            onClick={resetGame}
            className="flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-poppins font-medium hover:bg-purple-700 hover:scale-105 transition-all duration-200 mx-auto"
          >
            <RotateCcw size={20} />
            <span>Play Again</span>
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
      {/* Header */}
      <div className="animate-fade-in-down">
        <h1 className="text-3xl md:text-5xl font-poppins font-bold text-white mb-4">
          Triangle Detective Challenge
        </h1>
        <p className="text-lg md:text-xl font-lora text-purple-200">
          Question {currentQuestion + 1} of {questions.length} • Score: {score}
        </p>
      </div>

      {/* Triangle Visualization */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-8">
        <svg
          viewBox="0 0 300 200"
          className="w-64 h-44 md:w-80 md:h-56 mx-auto mb-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M50 150 L200 150 L200 50 Z"
            stroke="white"
            strokeWidth="2"
            fill="rgba(255,255,255,0.1)"
          />
          <path
            d="M180 150 L180 130 L200 130"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
          />
          
          {/* Labels */}
          <text x="125" y="170" textAnchor="middle" className="fill-blue-400 font-poppins text-sm">
            {question.triangle.adjacent ? `Adjacent: ${question.triangle.adjacent}` : 'Adjacent: ?'}
          </text>
          <text x="220" y="100" textAnchor="start" className="fill-green-400 font-poppins text-sm">
            {question.triangle.opposite ? `Opposite: ${question.triangle.opposite}` : 'Opposite: ?'}
          </text>
          <text x="125" y="35" textAnchor="middle" className="fill-red-400 font-poppins text-sm">
            {question.triangle.hypotenuse ? `Hypotenuse: ${question.triangle.hypotenuse}` : 'Hypotenuse: ?'}
          </text>
        </svg>

        <p className="text-xl font-lora text-white font-semibold">
          {question.question}
        </p>
      </div>

      {/* Answer Choices */}
      <div className="grid grid-cols-2 gap-4 max-w-md w-full">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(index)}
            disabled={showResult}
            className={`p-4 rounded-xl font-poppins font-medium transition-all duration-200 border-2 ${
              showResult
                ? index === question.correctAnswer
                  ? 'bg-green-500/30 border-green-500 text-green-100'
                  : index === selectedAnswer
                    ? 'bg-red-500/30 border-red-500 text-red-100'
                    : 'bg-gray-500/20 border-gray-500 text-gray-300'
                : 'bg-white/10 border-white/30 text-white hover:bg-white/20 hover:scale-105'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              {showResult && index === question.correctAnswer && <CheckCircle size={20} />}
              {showResult && index === selectedAnswer && index !== question.correctAnswer && <XCircle size={20} />}
              <span>{answer}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Result Message */}
      {showResult && (
        <div className="animate-fade-in-down">
          <p className={`text-lg font-lora ${
            selectedAnswer === question.correctAnswer ? 'text-green-300' : 'text-red-300'
          }`}>
            {selectedAnswer === question.correctAnswer 
              ? "Correct! Great job! 🎉" 
              : "Not quite right, but keep trying! 💪"}
          </p>
        </div>
      )}
    </div>
  );
};

export default PracticeGameSlide;
