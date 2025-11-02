import React from 'react';
import { RestaurantAd } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';
import { ChatIcon } from './icons/ChatIcon';

interface PromotionalAdModalProps {
  ad: (RestaurantAd & { restaurantName: string }) | null;
  onClose: () => void;
  onMessage: (restaurantId: string) => void;
}

export const PromotionalAdModal: React.FC<PromotionalAdModalProps> = ({ ad, onClose, onMessage }) => {
  if (!ad) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[60]">
      <div className="bg-slate-800 text-white rounded-lg shadow-2xl w-full max-w-lg mx-4 transform transition-all animate-fade-in-up">
        <div className="p-4 border-b border-slate-700 flex justify-between items-center">
            <h2 className="text-lg font-bold text-indigo-400 flex items-center gap-2"><SparklesIcon className="w-5 h-5"/> A special offer for you!</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
        </div>
        <div className="p-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
                 {ad.imageUrl && <img src={ad.imageUrl} alt={ad.headline} className="w-full sm:w-32 h-32 object-cover rounded-md flex-shrink-0" />}
                <div className="text-center sm:text-left flex-grow">
                    <p className="text-sm font-bold text-purple-300">{ad.restaurantName}</p>
                    <h3 className="text-xl font-bold mb-2 text-white">{ad.headline}</h3>
                    <p className="mb-4 text-sm text-slate-300">{ad.body}</p>
                </div>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button onClick={() => onMessage(ad.restaurantId)} className="flex-1 flex items-center justify-center text-sm bg-indigo-600 text-white font-semibold py-3 px-4 rounded-md transition-colors duration-300 hover:bg-indigo-500">
                    <ChatIcon className="w-5 h-5 mr-2" />
                    Message Restaurant
                </button>
                <button onClick={onClose} className="flex-1 bg-slate-700 text-white font-semibold py-3 px-4 rounded-md text-sm hover:bg-slate-600">
                    Maybe Later
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};