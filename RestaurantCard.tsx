import React from 'react';
import { Restaurant } from '../types';
import { GiftIcon } from './icons/GiftIcon';
import { ChatIcon } from './icons/ChatIcon';
import { HeartIcon } from './icons/HeartIcon';
import { StarIcon } from './icons/StarIcon';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onCheckIn: (restaurantId: string) => void;
  hasVisited: boolean;
  onMessageClick: (restaurant: Restaurant) => void;
  onSelectRestaurant: (restaurantId: string) => void;
  isFollowed: boolean;
  onToggleFollow: (restaurantId: string) => void;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ 
  restaurant, 
  onCheckIn, 
  hasVisited, 
  onMessageClick, 
  onSelectRestaurant,
  isFollowed,
  onToggleFollow
}) => {
  const averageRating = restaurant.ratings.length > 0 
    ? restaurant.ratings.reduce((sum, rating) => sum + rating.stars, 0) / restaurant.ratings.length 
    : 0;

  const handleFollowClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFollow(restaurant.id);
  };
  
  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-md flex flex-col group transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/20">
      <div className="relative cursor-pointer" onClick={() => onSelectRestaurant(restaurant.id)}>
        <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-40 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute top-2 right-2">
            <button
              onClick={handleFollowClick}
              className="p-2 bg-slate-900/50 rounded-full transition-colors hover:bg-slate-900/80"
              aria-label={isFollowed ? 'Unfollow restaurant' : 'Follow restaurant'}
            >
              <HeartIcon className={`w-5 h-5 transition-all ${isFollowed ? 'text-red-500 fill-current' : 'text-white'}`} />
            </button>
        </div>
        {averageRating > 0 && (
          <div className="absolute bottom-2 right-2 flex items-center bg-slate-900/70 backdrop-blur-sm px-2 py-1 rounded-full text-xs">
            <StarIcon className="w-3 h-3 text-yellow-400 mr-1" />
            <span className="text-white font-semibold">{averageRating.toFixed(1)}</span>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
         <div className="cursor-pointer" onClick={() => onSelectRestaurant(restaurant.id)}>
            <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{restaurant.name}</h3>
            <p className="text-indigo-400 text-sm mb-2">{restaurant.cuisine}</p>
            <p className="text-slate-400 text-xs mb-4">{restaurant.location}</p>
         </div>
        <div className="mt-auto space-y-2">
            <button
              onClick={() => onCheckIn(restaurant.id)}
              disabled={hasVisited}
              className="w-full flex items-center justify-center text-sm bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-300 hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {hasVisited ? (
                'Visited'
              ) : (
                <>
                  <GiftIcon className="w-4 h-4 mr-2" />
                  Check-in & Earn 50 Points
                </>
              )}
            </button>
            <button
              onClick={() => onMessageClick(restaurant)}
              className="w-full flex items-center justify-center text-sm bg-slate-700 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-300 hover:bg-slate-600"
            >
              <ChatIcon className="w-4 h-4 mr-2" />
              Message
            </button>
        </div>
      </div>
    </div>
  );
};