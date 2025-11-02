import React from 'react';
import { Notification } from '../types';
import { BellIcon } from './icons/BellIcon';

interface NotificationPanelProps {
  notifications: Notification[];
  onClose: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ notifications, onClose }) => {
  return (
    <div className="absolute top-16 right-0 sm:right-4 w-full sm:w-full sm:max-w-sm bg-slate-800 border border-slate-700 rounded-lg shadow-2xl z-50">
      <div className="p-4 border-b border-slate-700 flex justify-between items-center">
        <h3 className="font-bold text-white">Notifications</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.length > 0 ? (
          notifications.map(notif => (
            <div key={notif.id} className="p-4 border-b border-slate-700/50 flex items-start gap-3 hover:bg-slate-700/50">
              {!notif.read && <div className="w-2 h-2 bg-indigo-500 rounded-full mt-1.5 flex-shrink-0"></div>}
              <div className={notif.read ? 'ml-5' : ''}>
                <p className="text-sm text-slate-200">{notif.message}</p>
                <p className="text-xs text-slate-500 mt-1">{new Date(notif.timestamp).toLocaleString()}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-slate-500">
            <BellIcon className="w-12 h-12 mx-auto mb-2"/>
            <p>You have no notifications yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};