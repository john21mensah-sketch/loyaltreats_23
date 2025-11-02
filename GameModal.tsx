import React, { useState } from 'react';
import { Restaurant } from '../types';
import { EmojiHunt } from './games/EmojiHunt';
import { CuisineQuiz } from './games/CuisineQuiz';
import { MemoryMatch } from './games/MemoryMatch';
import { SpinToWin } from './games/SpinToWin';
import { GiftIcon } from './icons/GiftIcon';
import { QuizIcon } from './icons/QuizIcon';
import { MemoryIcon } from './icons/MemoryIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface GameModalProps {
  onClose: () => void;
  onGameEnd: (points: number) => void;
  restaurants: Restaurant[];
}

type Game = 'select' | 'emoji-hunt' | 'cuisine-quiz' | 'memory-match' | 'spin-to-win';

export const GameModal: React.FC<GameModalProps> = ({ onClose, onGameEnd, restaurants }) => {
  const [activeGame, setActiveGame] = useState<Game>('select');

  const GameSelection = () => (
    <div>
      <h2 className="text-2xl font-bold text-center mb-6 text-indigo-400">Game Hub</h2>
      <div className="space-y-4">
        <button
          onClick={() => setActiveGame('spin-to-win')}
          className="w-full flex items-center text-left p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
        >
          <SparklesIcon className="w-8 h-8 text-indigo-400 mr-4" />
          <div>
            <p className="font-bold text-white">Spin to Win</p>
            <p className="text-sm text-slate-400">Spin the wheel for a surprise reward!</p>
          </div>
        </button>
        <button
          onClick={() => setActiveGame('emoji-hunt')}
          className="w-full flex items-center text-left p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
        >
          <GiftIcon className="w-8 h-8 text-indigo-400 mr-4" />
          <div>
            <p className="font-bold text-white">Emoji Hunt</p>
            <p className="text-sm text-slate-400">Find the matching emoji. Earn 25 points.</p>
          </div>
        </button>
        <button
          onClick={() => setActiveGame('cuisine-quiz')}
          className="w-full flex items-center text-left p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
        >
          <QuizIcon className="w-8 h-8 text-indigo-400 mr-4" />
          <div>
            <p className="font-bold text-white">Cuisine Quiz</p>
            <p className="text-sm text-slate-400">Test your foodie knowledge. Earn 35 points.</p>
          </div>
        </button>
        <button
          onClick={() => setActiveGame('memory-match')}
          className="w-full flex items-center text-left p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
        >
          <MemoryIcon className="w-8 h-8 text-indigo-400 mr-4" />
          <div>
            <p className="font-bold text-white">Memory Match</p>
            <p className="text-sm text-slate-400">Match all the pairs. Earn 50 points.</p>
          </div>
        </button>
      </div>
    </div>
  );
  
  const handleBackToSelect = () => {
    setActiveGame('select');
  };

  const renderGame = () => {
    switch (activeGame) {
      case 'spin-to-win':
        return <SpinToWin onGameEnd={onGameEnd} />;
      case 'emoji-hunt':
        return <EmojiHunt onGameEnd={onGameEnd} />;
      case 'cuisine-quiz':
        return <CuisineQuiz onGameEnd={onGameEnd} restaurants={restaurants} />;
      case 'memory-match':
        return <MemoryMatch onGameEnd={onGameEnd} />;
      case 'select':
      default:
        return <GameSelection />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-gray-800 text-white rounded-lg shadow-2xl p-6 w-full max-w-md mx-4 relative">
        <div className="flex justify-between items-center mb-4 h-6">
            {activeGame !== 'select' ? (
                <button onClick={handleBackToSelect} className="text-indigo-400 text-sm hover:text-indigo-300">
                    &larr; Back to Games
                </button>
            ) : <div />}
            <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-white text-2xl font-bold">&times;</button>
        </div>
        <div className="mt-2">
            {renderGame()}
        </div>
      </div>
    </div>
  );
};