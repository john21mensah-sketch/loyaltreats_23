import React, { useMemo, useState } from 'react';
import { Restaurant, MenuItem } from '../types';
import { StarIcon } from './icons/StarIcon';
import { TicketIcon } from './icons/TicketIcon';
import { ChatIcon } from './icons/ChatIcon';

interface RedeemModalProps {
    isOpen: boolean;
    onClose: () => void;
    restaurants: Restaurant[];
    customerPoints: number;
    onRedeem: (restaurant: Restaurant, item: MenuItem) => boolean;
    onMessageRestaurant: (restaurant: Restaurant) => void;
}

type RedeemableItem = {
    restaurant: Restaurant;
    item: MenuItem;
};

export const RedeemModal: React.FC<RedeemModalProps> = ({ isOpen, onClose, restaurants, customerPoints, onRedeem, onMessageRestaurant }) => {
    const [redeemedItem, setRedeemedItem] = useState<RedeemableItem | null>(null);

    const redeemableItems = useMemo(() => {
        const items: RedeemableItem[] = [];
        restaurants.forEach(restaurant => {
            if (restaurant.monthlyFeePaid) {
                restaurant.menu.forEach(item => {
                    if (item.redeemablePoints && item.redeemablePoints > 0) {
                        items.push({ restaurant, item });
                    }
                });
            }
        });
        return items.sort((a, b) => (a.item.redeemablePoints ?? 0) - (b.item.redeemablePoints ?? 0));
    }, [restaurants]);

    const handleRedeemClick = (restaurant: Restaurant, item: MenuItem) => {
        if (onRedeem(restaurant, item)) {
            setRedeemedItem({ restaurant, item });
        }
    };

    const handleCloseAndReset = () => {
        setRedeemedItem(null);
        onClose();
    };
    
    const handleMessageAndClose = (restaurant: Restaurant) => {
        onMessageRestaurant(restaurant);
        handleCloseAndReset();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-gray-800 text-white rounded-lg shadow-2xl p-0 w-full max-w-lg mx-4 flex flex-col max-h-[80vh]">
                <div className="bg-gray-900/80 backdrop-blur-sm p-4 flex justify-between items-center rounded-t-lg">
                    <h2 className="text-xl font-bold">{redeemedItem ? 'Success!' : 'Redeem a Meal'}</h2>
                    <button onClick={handleCloseAndReset} className="text-gray-400 hover:text-white text-2xl font-bold">&times;</button>
                </div>
                
                {redeemedItem ? (
                    <div className="p-8 text-center">
                        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                           <TicketIcon className="w-8 h-8 text-white"/>
                        </div>
                        <h3 className="text-2xl font-bold text-white">Meal Redeemed!</h3>
                        <p className="text-slate-300 mt-2">You have successfully redeemed a <span className="font-semibold text-indigo-400">{redeemedItem.item.name}</span> from <span className="font-semibold text-indigo-400">{redeemedItem.restaurant.name}</span>.</p>
                        <p className="text-slate-400 mt-4 text-sm">
                            You can visit the restaurant and show this confirmation or message them to arrange pickup/delivery.
                        </p>
                        <div className="mt-6 flex flex-col sm:flex-row gap-3">
                             <button
                                onClick={() => handleMessageAndClose(redeemedItem.restaurant)}
                                className="w-full flex items-center justify-center text-sm bg-indigo-600 text-white font-semibold py-3 px-4 rounded-md transition-colors duration-300 hover:bg-indigo-500"
                            >
                                <ChatIcon className="w-5 h-5 mr-2" />
                                Message Restaurant
                            </button>
                            <button
                                onClick={handleCloseAndReset}
                                className="w-full bg-slate-700 text-white font-semibold py-3 px-4 rounded-md text-sm hover:bg-slate-600"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="p-6 flex-1 overflow-y-auto">
                        <div className="text-center mb-4 pb-4 border-b border-slate-700">
                             <p className="text-slate-300">You have</p>
                             <div className="flex items-center justify-center text-3xl font-bold text-yellow-400 my-1">
                                <StarIcon className="w-7 h-7 mr-2"/>
                                {customerPoints} Points
                            </div>
                        </div>

                        <div className="space-y-3">
                            {redeemableItems.map(({ restaurant, item }, index) => {
                                const canAfford = customerPoints >= (item.redeemablePoints ?? Infinity);
                                return (
                                    <div key={`${restaurant.id}-${index}`} className="bg-slate-700/50 p-4 rounded-lg flex items-center justify-between">
                                        <div>
                                            <p className="font-bold text-white">{item.name}</p>
                                            <p className="text-xs text-indigo-300">{restaurant.name}</p>
                                        </div>
                                        <div className="text-right">
                                            <button 
                                                onClick={() => handleRedeemClick(restaurant, item)}
                                                disabled={!canAfford}
                                                className="bg-green-600 text-white font-bold text-sm py-2 px-4 rounded-full hover:bg-green-500 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50 flex items-center"
                                            >
                                                <StarIcon className="w-4 h-4 mr-1.5"/>
                                                {item.redeemablePoints}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                             {redeemableItems.length === 0 && (
                                <p className="text-center text-slate-400 py-8">No redeemable items available right now. Check back later!</p>
                             )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};