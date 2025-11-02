import React, { useState, useEffect } from 'react';

interface EmojiHuntProps {
  onGameEnd: (points: number) => void;
}

const EMOJIS = ['🍕', '🍔', '🍣', '🌮', '🍜', '🍩'];
const POINTS_PER_WIN = 25;

export const EmojiHunt: React.FC<EmojiHuntProps> = ({ onGameEnd }) => {
  const [targetEmoji, setTargetEmoji] = useState('');
  const [shuffledEmojis, setShuffledEmojis] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [isLocked, setIsLocked] = useState(false);

  const setupGame = () => {
    setIsLocked(false);
    const randomTarget = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    setTargetEmoji(randomTarget);
    setShuffledEmojis([...EMOJIS].sort(() => Math.random() - 0.5));
    setMessage('');
  };

  useEffect(() => {
    setupGame();
  }, []);

  const handleEmojiClick = (emoji: string) => {
    if (isLocked) return;
    setIsLocked(true);

    if (emoji === targetEmoji) {
      setMessage(`Correct! You earned ${POINTS_PER_WIN} points!`);
      onGameEnd(POINTS_PER_WIN);
      setTimeout(() => {
        setupGame();
      }, 1500);
    } else {
      setMessage('Oops, wrong one! No points this round.');
      onGameEnd(0);
      setTimeout(() => {
        setupGame();
      }, 1500);
    }
  };

  return (
    <div>
        <h2 className="text-2xl font-bold text-center mb-4 text-indigo-400">Emoji Hunt!</h2>
        <p className="text-center text-gray-300 mb-6">
          Click on the correct emoji to win points: <span className="text-4xl">{targetEmoji}</span>
        </p>
        <div className="grid grid-cols-3 gap-4 mb-6">
          {shuffledEmojis.map((emoji, index) => (
            <button
              key={index}
              onClick={() => handleEmojiClick(emoji)}
              disabled={isLocked}
              className="text-5xl p-4 bg-gray-700 rounded-lg transform hover:scale-110 transition-transform duration-200 disabled:opacity-50 disabled:scale-100"
            >
              {emoji}
            </button>
          ))}
        </div>
        {message && <p className="text-center font-semibold text-lg animate-pulse">{message}</p>}
      </div>
  );
};
