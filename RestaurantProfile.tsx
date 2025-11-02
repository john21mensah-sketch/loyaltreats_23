import React, { useState } from 'react';
import { Restaurant, Customer, Booking, MenuItem } from '../types';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { StarIcon } from './icons/StarIcon';
import { ChatIcon } from './icons/ChatIcon';
import { HeartIcon } from './icons/HeartIcon';
import { TicketIcon } from './icons/TicketIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { UsersIcon } from './icons/UsersIcon';
import { OrderItemModal } from './OrderItemModal';

interface RestaurantProfileProps {
  restaurant: Restaurant;
  customer: Customer;
  onBack: () => void;
  onAddRating: (restaurantId: string, rating: { stars: number; comment: string }) => void;
  onMessageClick: (restaurant: Restaurant) => void;
  onToggleFollow: (restaurantId: string) => void;
  onBookTable: (restaurant: Restaurant, details: { date: string, time: string, partySize: number }) => void;
  onPurchaseItem: (restaurant: Restaurant, item: MenuItem, action: 'buy' | 'redeem' | 'discount') => boolean;
}

type Tab = 'menu' | 'posts' | 'services' | 'reviews' | 'booking';
type OrderAction = 'buy' | 'redeem' | 'discount';

export const RestaurantProfile: React.FC<RestaurantProfileProps> = ({ restaurant, customer, onBack, onAddRating, onMessageClick, onToggleFollow, onBookTable, onPurchaseItem }) => {
  const [activeTab, setActiveTab] = useState<Tab>('menu');
  
  // Rating state
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  // Booking state
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('19:00');
  const [partySize, setPartySize] = useState(2);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Order state
  const [isOrderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [orderAction, setOrderAction] = useState<OrderAction | null>(null);

  const handleMenuItemAction = (item: MenuItem, action: OrderAction) => {
    setSelectedItem(item);
    setOrderAction(action);
    setOrderModalOpen(true);
  };

  const handleConfirmOrder = () => {
    if (selectedItem && orderAction) {
        onPurchaseItem(restaurant, selectedItem, orderAction);
        setOrderModalOpen(false);
        setSelectedItem(null);
        setOrderAction(null);
    }
  };

  const handleRatingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRating > 0) {
      onAddRating(restaurant.id, { stars: newRating, comment: newComment });
      setNewRating(0);
      setNewComment('');
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onBookTable(restaurant, { date: bookingDate, time: bookingTime, partySize });
    setBookingStatus('success');
    setTimeout(() => {
        setBookingStatus('idle');
        setBookingDate('');
    }, 3000);
  };
  
  const customerHasRated = restaurant.ratings.some(r => r.customerId === customer.id);
  const isFollowed = customer.followedRestaurantIds.includes(restaurant.id);

  const averageRating = restaurant.ratings.length > 0
    ? restaurant.ratings.reduce((acc, r) => acc + r.stars, 0) / restaurant.ratings.length
    : 0;

  const TabButton: React.FC<{ tab: Tab, label: string }> = ({ tab, label }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition-colors ${
        activeTab === tab ? 'bg-slate-800 text-indigo-400' : 'bg-slate-900 text-slate-400 hover:bg-slate-800/50'
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
    <div className="container mx-auto p-4">
      <button onClick={onBack} className="flex items-center gap-2 text-indigo-400 bg-slate-800/50 hover:bg-slate-700/50 px-4 py-2 rounded-full mb-4 transition-colors">
        <ArrowLeftIcon className="w-5 h-5" />
        <span className="text-sm font-semibold">Back to Discover</span>
      </button>

      <div className="bg-slate-800/50 rounded-lg shadow-lg overflow-hidden">
        <div className="relative">
          <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-48 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold text-white">{restaurant.name}</h1>
              <p className="text-indigo-300">{restaurant.cuisine} - {restaurant.location}</p>
              <div className="flex items-center mt-2">
                <StarIcon className="w-5 h-5 text-yellow-400 mr-1" />
                <span className="text-white font-semibold">{averageRating.toFixed(1)}</span>
                <span className="text-slate-400 ml-2">({restaurant.ratings.length} reviews)</span>
              </div>
            </div>
             <div className="flex items-center gap-2">
                <button
                onClick={() => onMessageClick(restaurant)}
                className="p-3 bg-slate-900/50 rounded-full transition-colors hover:bg-slate-900/80"
                aria-label="Message restaurant"
                >
                <ChatIcon className="w-5 h-5 text-white" />
                </button>
                <button
                onClick={() => onToggleFollow(restaurant.id)}
                className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-colors ${isFollowed ? 'bg-indigo-600 text-white hover:bg-indigo-500' : 'bg-slate-700 text-white hover:bg-slate-600'}`}
                >
                  <HeartIcon className={`w-5 h-5 transition-all ${isFollowed ? 'text-white fill-current' : 'text-white'}`} />
                  {isFollowed ? 'Following' : 'Follow'}
                </button>
            </div>
          </div>
        </div>
        
        <div className="px-6 pt-4 border-b border-slate-700">
          <div className="flex">
            <TabButton tab="menu" label="Menu" />
            <TabButton tab="booking" label="Book a Table" />
            <TabButton tab="posts" label="Posts" />
            <TabButton tab="services" label="Services" />
            <TabButton tab="reviews" label="Reviews" />
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'menu' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {restaurant.menu.length > 0 ? restaurant.menu.map((item, index) => {
                 const canRedeem = item.redeemablePoints && customer.points >= item.redeemablePoints;
                 const canDiscount = item.discount && customer.points >= item.discount.pointsCost;
                 return (
                    <div key={index} className="bg-slate-800 p-4 rounded-md flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between">
                          <h4 className="font-semibold text-white">{item.name}</h4>
                        </div>
                        <p className="text-sm text-slate-400 mt-1 mb-3">{item.description}</p>
                      </div>
                      <div className="mt-auto space-y-2">
                        <button 
                            onClick={() => handleMenuItemAction(item, 'buy')}
                            className="w-full text-sm bg-indigo-600 text-white font-bold py-2 px-4 rounded-md transition-colors hover:bg-indigo-500">
                                Buy for GHS {item.price.toFixed(2)}
                        </button>
                        {item.redeemablePoints && (
                           <button 
                                onClick={() => handleMenuItemAction(item, 'redeem')}
                                disabled={!canRedeem}
                                className="w-full flex items-center justify-center text-sm bg-green-600 text-white font-semibold py-2 px-4 rounded-md transition-colors hover:bg-green-500 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50">
                               <StarIcon className="w-4 h-4 mr-2" />
                               Redeem for {item.redeemablePoints} pts
                           </button>
                        )}
                        {item.discount && (
                            <button 
                                onClick={() => handleMenuItemAction(item, 'discount')}
                                disabled={!canDiscount}
                                className="w-full flex items-center justify-center text-sm bg-yellow-500 text-slate-900 font-semibold py-2 px-4 rounded-md transition-colors hover:bg-yellow-400 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50">
                               <TicketIcon className="w-4 h-4 mr-2" />
                               Use {item.discount.pointsCost} pts for GHS {item.discount.discountValue.toFixed(2)} off
                           </button>
                        )}
                      </div>
                    </div>
                );
              }) : <p className="text-slate-400 md:col-span-2 text-center py-8">This restaurant hasn't added their menu yet.</p>}
            </div>
          )}
           {activeTab === 'posts' && (
             <div className="space-y-4">
              {restaurant.posts.length > 0 ? restaurant.posts.slice().sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime()).map(post => (
                <div key={post.id} className="bg-slate-800 p-4 rounded-lg">
                   <p className="text-slate-300 whitespace-pre-wrap">{post.text}</p>
                   <p className="text-xs text-slate-500 text-right mt-3">{new Date(post.timestamp).toLocaleString()}</p>
                </div>
              )) : (
                <p className="text-slate-400 text-center py-8">This restaurant hasn't made any posts yet.</p>
              )}
            </div>
          )}
          {activeTab === 'services' && (
             <ul className="space-y-3">
              {restaurant.services.length > 0 ? restaurant.services.map((service) => (
                <li key={service.id} className="bg-slate-800 p-4 rounded-md">
                  <h4 className="font-semibold text-white">{service.name}</h4>
                  <p className="text-sm text-slate-400 mt-1">{service.description}</p>
                </li>
              )) : <p className="text-slate-400 text-center py-8">No services listed for this restaurant.</p>}
            </ul>
          )}
          {activeTab === 'booking' && (
            <div className="max-w-md mx-auto">
                {bookingStatus === 'success' ? (
                    <div className="bg-green-500/20 border border-green-500 text-green-300 p-6 rounded-lg text-center">
                        <h3 className="text-xl font-bold">Booking Confirmed!</h3>
                        <p className="mt-2">We've sent a confirmation to your notifications. We look forward to seeing you!</p>
                    </div>
                ) : (
                    <form onSubmit={handleBookingSubmit} className="bg-slate-800 p-6 rounded-lg space-y-4">
                        <h3 className="text-xl font-bold text-white text-center mb-4">Reserve Your Table</h3>
                        <div>
                            <label htmlFor="booking-date" className="block text-sm font-medium text-slate-300 mb-1">Date</label>
                            <input type="date" id="booking-date" value={bookingDate} onChange={e => setBookingDate(e.target.value)} required min={new Date().toISOString().split('T')[0]} className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="booking-time" className="block text-sm font-medium text-slate-300 mb-1">Time</label>
                                <input type="time" id="booking-time" value={bookingTime} onChange={e => setBookingTime(e.target.value)} required className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
                            </div>
                            <div>
                                <label htmlFor="party-size" className="block text-sm font-medium text-slate-300 mb-1">Party Size</label>
                                <div className="relative">
                                    <UsersIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"/>
                                    <input type="number" id="party-size" value={partySize} onChange={e => setPartySize(parseInt(e.target.value, 10))} required min="1" max="20" className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 pl-9 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
                                </div>
                            </div>
                        </div>
                         <button type="submit" className="w-full mt-4 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-md text-sm hover:bg-indigo-500 disabled:bg-slate-600">
                            Book Now
                        </button>
                    </form>
                )}
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {!customerHasRated && (
                <form onSubmit={handleRatingSubmit} className="bg-slate-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">Leave a Review</h4>
                  <div className="flex items-center mb-3">
                    {[1, 2, 3, 4, 5].map(star => (
                      <StarIcon
                        key={star}
                        className={`w-7 h-7 cursor-pointer transition-colors ${
                          (hoverRating || newRating) >= star ? 'text-yellow-400' : 'text-slate-600'
                        }`}
                        onClick={() => setNewRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                      />
                    ))}
                  </div>
                  <textarea
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    placeholder="Share your experience..."
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-md p-2 text-white placeholder-slate-400"
                    rows={3}
                  />
                  <button type="submit" disabled={newRating === 0} className="mt-3 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed">
                    Submit Review
                  </button>
                </form>
              )}
               {restaurant.ratings.slice().reverse().map((rating, index) => (
                <div key={index} className="bg-slate-800 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                     <p className="font-semibold text-white">{rating.customerName}</p>
                     <div className="flex">
                        {[...Array(rating.stars)].map((_, i) => <StarIcon key={i} className="w-4 h-4 text-yellow-400" />)}
                        {[...Array(5 - rating.stars)].map((_, i) => <StarIcon key={i} className="w-4 h-4 text-slate-600" />)}
                     </div>
                  </div>
                  <p className="text-sm text-slate-400 mt-2">{rating.comment}</p>
                  <p className="text-xs text-slate-500 text-right mt-2">{new Date(rating.timestamp).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
    {isOrderModalOpen && selectedItem && orderAction && (
        <OrderItemModal
            isOpen={isOrderModalOpen}
            onClose={() => setOrderModalOpen(false)}
            onConfirm={handleConfirmOrder}
            restaurant={restaurant}
            item={selectedItem}
            actionType={orderAction}
            customerPoints={customer.points}
        />
    )}
    </>
  );
};