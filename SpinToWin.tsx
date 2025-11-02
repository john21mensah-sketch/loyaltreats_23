import React, { useState } from 'react';

interface SpinToWinProps {
  onGameEnd: (points: number) => void;
}

const SEGMENTS = [
    { points: 5, color: '#4f46e5' },   // Indigo
    { points: 50, color: '#d97706' },  // Amber
    { points: 10, color: '#10b981' },  // Emerald
    { points: 25, color: '#3b82f6' },  // Blue
    { points: 0, color: '#64748b' },   // Slate
    { points: 20, color: '#8b5cf6' },  // Violet
    { points: 15, color: '#ec4899' },  // Pink
    { points: 100, color: '#f59e0b' } // Amber-dark
];
const DEGREES_PER_SEGMENT = 360 / SEGMENTS.length;

export const SpinToWin: React.FC<SpinToWinProps> = ({ onGameEnd }) => {
    const [isSpinning, setIsSpinning] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [message, setMessage] = useState('');

    const handleSpin = () => {
        if (isSpinning) return;
        
        setIsSpinning(true);
        setMessage('');

        const spinCycles = Math.floor(Math.random() * 3) + 4; // 4 to 6 full rotations
        const targetSegment = Math.floor(Math.random() * SEGMENTS.length);
        const randomOffset = Math.random() * (DEGREES_PER_SEGMENT - 10) + 5; // Land somewhere within the segment
        const finalRotation = (spinCycles * 360) + (targetSegment * DEGREES_PER_SEGMENT) + randomOffset;
        
        setRotation(finalRotation);

        setTimeout(() => {
            const pointsWon = SEGMENTS[targetSegment].points;
            if (pointsWon > 0) {
                setMessage(`Congratulations! You won ${pointsWon} points!`);
            } else {
                setMessage("Better luck next time!");
            }
            onGameEnd(pointsWon);
            setIsSpinning(false);
        }, 5000); // Corresponds to the animation duration
    };

    return (
        <div className="flex flex-col items-center">
            <h2 className="text-2xl font-bold text-center mb-4 text-indigo-400">Spin to Win!</h2>
            <p className="text-center text-gray-300 mb-6">Click the button to spin the wheel for a surprise reward!</p>

            <div className="relative w-64 h-64 mb-6">
                <div 
                    className="absolute w-full h-full rounded-full border-4 border-slate-600 transition-transform duration-[5000ms] ease-out"
                    style={{ 
                        transform: `rotate(${rotation}deg)`,
                        background: `conic-gradient(${SEGMENTS.map((s, i) => `${s.color} ${i * DEGREES_PER_SEGMENT}deg, ${s.color} ${(i + 1) * DEGREES_PER_SEGMENT}deg`).join(', ')})`
                     }}
                >
                    {SEGMENTS.map((segment, index) => (
                        <div 
                            key={index}
                            className="absolute w-1/2 h-1/2 origin-bottom-right flex items-center justify-end pr-5"
                            style={{ transform: `rotate(${index * DEGREES_PER_SEGMENT + DEGREES_PER_SEGMENT / 2}deg)` }}
                        >
                            <span className="font-bold text-white text-lg" style={{ transform: 'rotate(-90deg)' }}>{segment.points}</span>
                        </div>
                    ))}
                </div>
                {/* Pointer */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-0 h-0 
                    border-l-8 border-l-transparent
                    border-r-8 border-r-transparent
                    border-t-[16px] border-t-red-500 z-10">
                </div>
            </div>

            <button
                onClick={handleSpin}
                disabled={isSpinning}
                className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed"
            >
                {isSpinning ? 'Spinning...' : 'SPIN'}
            </button>
            {message && <p className="text-center font-semibold text-lg mt-4 animate-pulse">{message}</p>}
        </div>
    );
};
