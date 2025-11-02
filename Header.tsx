import React from 'react';
import { StarIcon } from './icons/StarIcon';
import { BellIcon } from './icons/BellIcon';
import { LogoutIcon } from './icons/LogoutIcon';

interface HeaderProps {
  userName?: string;
  onLogout: () => void;
  isCustomer: boolean;
  customerPoints?: number;
  unreadCount?: number;
  onNotificationClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ userName, onLogout, isCustomer, customerPoints, unreadCount, onNotificationClick }) => {
  return (
    <header className="bg-slate-900/60 backdrop-blur-sm p-3 sticky top-0 z-50 border-b border-slate-700/50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold text-white tracking-wide">
          Loyalty<span className="text-indigo-400">Eats</span>
        </h1>
        <div className="flex items-center space-x-4">
          {isCustomer && (
            <div className="flex items-center space-x-4">
              {customerPoints !== undefined && (
                <div className="flex items-center bg-slate-700/50 text-white px-3 py-1 rounded-full">
                  <StarIcon className="w-4 h-4 text-yellow-400 mr-2" />
                  <span className="font-semibold text-sm">{customerPoints}</span>
                </div>
              )}
              <button onClick={onNotificationClick} className="relative text-slate-300 hover:text-white">
                <BellIcon className="w-6 h-6"/>
                {unreadCount !== undefined && unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
            </div>
          )}
           {userName && <span className="text-slate-300 text-sm hidden sm:block">Welcome, {userName}</span>}
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 bg-slate-800 p-2 rounded-full transition-colors duration-300 text-slate-300 hover:bg-slate-700 hover:text-white"
               aria-label="Logout"
            >
              <LogoutIcon className="w-5 h-5" />
               <span className="hidden sm:block text-xs font-medium pr-2">Logout</span>
            </button>
        </div>
      </div>
    </header>
  );
};
