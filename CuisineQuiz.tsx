import React, { useState, useEffect, useMemo } from 'react';
import { Restaurant } from '../../types';

interface CuisineQuizProps {
  restaurants: Restaurant[];
  onGameEnd: (points: number) => void;
}

const POINTS_PER_WIN = 35;

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

export const CuisineQuiz: React.FC<CuisineQuizProps> = ({ restaurants, onGameEnd }) => {
  const [currentQuestion, setCurrentQuestion] = useState<{ restaurant: Restaurant; options: string[] } | null>(null);
  const [message, setMessage] = useState('');
  const [isLocked, setIsLocked] = useState(false);

  const uniqueCuisines = useMemo(() => {
    const cuisines = new Set(restaurants.map(r => r.cuisine));
    return Array.from(cuisines);
  }, [restaurants]);

  const setupQuestion = () => {
    setMessage('');
    setIsLocked(false);
    const availableRestaurants = restaurants.filter(r => r.monthlyFeePaid && r.cuisine);
    if (availableRestaurants.length < 1 || uniqueCuisines.length < 3) {
      setCurrentQuestion(null); 
      return;
    }

    const targetRestaurant = availableRestaurants[Math.floor(Math.random() * availableRestaurants.length)];
    const correctAnswer = targetRestaurant.cuisine;
    
    const wrongAnswers = shuffleArray(uniqueCuisines.filter(c => c !== correctAnswer)).slice(0, 2);
    
    const options = shuffleArray([correctAnswer, ...wrongAnswers]);

    setCurrentQuestion({
      restaurant: targetRestaurant,
      options,
    });
  };

  useEffect(() => {
    setupQuestion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restaurants, uniqueCuisines]);

  const handleOptionClick = (option: string) => {
    if (isLocked) return;
    setIsLocked(true);

    if (option === currentQuestion?.restaurant.cuisine) {
      setMessage(`Correct! You earned ${POINTS_PER_WIN} points!`);
      onGameEnd(POINTS_PER_WIN);
      setTimeout(() => {
        setupQuestion();
      }, 1500);
    } else {
      setMessage('Not quite! No points this round.');
      onGameEnd(0);
       setTimeout(() => {
        setupQuestion();
      }, 1500);
    }
  };

  if (!currentQuestion) {
      return <p className="text-center text-slate-400 p-8">Not enough restaurant data to start the quiz. Favorite more restaurants!</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-4 text-indigo-400">Cuisine Quiz!</h2>
      <p className="text-center text-gray-300 mb-2">
        What type of cuisine does this restaurant serve?
      </p>
      <p className="text-center text-white font-bold text-2xl mb-6">
        {currentQuestion.restaurant.name}
      </p>
      <div className="grid grid-cols-1 gap-3 mb-6">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionClick(option)}
            disabled={isLocked}
            className="text-lg p-3 bg-gray-700 rounded-lg transform hover:bg-indigo-600 transition-colors duration-200 disabled:opacity-50"
          >
            {option}
          </button>
        ))}
      </div>
       {message && <p className="text-center font-semibold text-lg animate-pulse">{message}</p>}
    </div>
  );
};
