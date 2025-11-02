import React, { useState, useEffect } from 'react';

interface MemoryMatchProps {
  onGameEnd: (points: number) => void;
}

const FOOD_EMOJIS = ['🍕', '🍔', '🍣', '🌮', '🍜', '🍩', '🍦', '🍰'];
const POINTS_PER_WIN = 50;
const GRID_SIZE = 16;

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

export const MemoryMatch: React.FC<MemoryMatchProps> = ({ onGameEnd }) => {
  const [cards, setCards] = useState<{ id: number, emoji: string, isFlipped: boolean, isMatched: boolean }[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [message, setMessage] = useState('');
  const [moves, setMoves] = useState(0);

  const setupGame = () => {
    const gameEmojis = shuffleArray(FOOD_EMOJIS).slice(0, GRID_SIZE / 2);
    const gameCards = shuffleArray([...gameEmojis, ...gameEmojis]).map((emoji, index) => ({
      id: index, emoji, isFlipped: false, isMatched: false,
    }));
    setCards(gameCards);
    setFlippedIndices([]);
    setMessage('');
    setMoves(0);
  };

  useEffect(() => {
    setupGame();
  }, []);

  useEffect(() => {
    const allMatched = cards.length > 0 && cards.every(card => card.isMatched);
    if (allMatched) {
        setMessage(`You won in ${Math.floor(moves / 2)} moves! +${POINTS_PER_WIN} points!`);
        onGameEnd(POINTS_PER_WIN);
        setTimeout(() => setupGame(), 2000);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards]);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [firstIndex, secondIndex] = flippedIndices;
      if (cards[firstIndex].emoji === cards[secondIndex].emoji) {
        setCards(prev => prev.map(card => 
          (card.id === cards[firstIndex].id || card.id === cards[secondIndex].id) 
            ? { ...card, isMatched: true } 
            : card
        ));
        setFlippedIndices([]);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            (card.id === cards[firstIndex].id || card.id === cards[secondIndex].id) 
              ? { ...card, isFlipped: false } 
              : card
          ));
          setFlippedIndices([]);
        }, 1000);
      }
    }
  }, [flippedIndices, cards]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length >= 2 || cards[index].isFlipped || cards[index].isMatched) return;
    
    setMoves(prev => prev + 1);
    setCards(prev => prev.map((card, i) => (i === index ? { ...card, isFlipped: true } : card)));
    setFlippedIndices(prev => [...prev, index]);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-2 text-indigo-400">Memory Match!</h2>
      <p className="text-center text-gray-300 mb-4">Find all matching pairs. Moves: {Math.floor(moves/2)}</p>
      <div className="grid grid-cols-4 gap-3 mb-4">
        {cards.map((card, index) => (
          <button
            key={index}
            onClick={() => handleCardClick(index)}
            className={`aspect-square rounded-lg flex items-center justify-center text-4xl transition-colors duration-300
              ${card.isFlipped || card.isMatched ? 'bg-indigo-500' : 'bg-gray-700 hover:bg-gray-600'}
              ${card.isMatched ? 'opacity-50 cursor-default' : ''}
            `}
            disabled={card.isFlipped || card.isMatched}
          >
           {(card.isFlipped || card.isMatched) ? card.emoji : '?'}
          </button>
        ))}
      </div>
      {message && <p className="text-center font-semibold text-lg animate-pulse">{message}</p>}
    </div>
  );
};
