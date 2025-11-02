import React, { useState, useEffect, useCallback } from 'react';
import { Customer, Restaurant, RestaurantAd, Recommendation, MessagesState, Post, MenuItem, AISuggestion, AlertMessage, Comment } from '../types';
import { getRestaurantRecommendation, getPersonalizedFeed, getAISuggestions, getPromotionalAd } from '../services/geminiService';
import { RestaurantCard } from './RestaurantCard';
import { GameModal } from './GameModal';
import { NewsFeed } from './NewsFeed';
import { SparklesIcon } from './icons/SparklesIcon';
import { StarIcon } from './icons/StarIcon';
import { ReceiptIcon } from './icons/ReceiptIcon';
import { TrophyIcon } from './icons/TrophyIcon';
import { LocationIcon } from './icons/LocationIcon';
import { ShareIcon } from './icons/ShareIcon';
import { QRIcon } from './icons/QRIcon';
import { MessagesIcon } from './icons/MessagesIcon';

const AdBanner: React.FC<{ ad: (RestaurantAd & { restaurantName: string }) | null; isLoading: boolean }> = ({ ad, isLoading }) => {
    if (isLoading) return <div className="bg-slate-700/50 rounded-lg p-6 text-center text-slate-400 animate-pulse">Loading special offers...</div>;
    if (!ad) return null;

    return (
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg p-6 shadow-lg my-6 flex flex-col sm:flex-row items-center gap-6">
            {ad.imageUrl && <img src={ad.imageUrl} alt={ad.headline} className="w-full sm:w-32 h-32 object-cover rounded-md" />}
            <div className="text-center sm:text-left flex-grow">
                 <p className="text-sm font-bold text-purple-200">{ad.restaurantName}</p>
                <h3 className="text-xl font-bold mb-2 flex items-center justify-center sm:justify-start"><SparklesIcon className="mr-2 h-5 w-5"/>{ad.headline}</h3>
                <p className="mb-4 text-sm">{ad.body}</p>
                <button className="bg-white text-indigo-600 font-bold py-2 px-5 rounded-full transition-transform hover:scale-105 text-sm">Learn More</button>
            </div>
        </div>
    );
};

const RecommendationCard: React.FC<{ recommendation: Recommendation | null, isLoading: boolean }> = ({ recommendation, isLoading }) => {
    if (isLoading) return <div className="bg-slate-800 rounded-lg p-6 text-center text-slate-400 animate-pulse">Finding your next favorite meal...</div>;
    if (!recommendation) return null;

    return (
        <div className="bg-slate-800 rounded-lg p-6 border border-indigo-500/30 h-full flex flex-col">
            <h3 className="text-md font-bold text-indigo-400 mb-2 flex items-center"><SparklesIcon className="mr-2 h-5 w-5" /> AI Recommendation</h3>
            <p className="text-xl font-semibold text-white mb-2">{recommendation.restaurantName}</p>
            <p className="text-slate-300 text-sm">{recommendation.reason}</p>
        </div>
    )
}

const AISuggestions: React.FC<{ customer: Customer, restaurants: Restaurant[] }> = ({ customer, restaurants }) => {
    const [suggestions, setSuggestions] = useState<AISuggestion[] | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSuggestions = async () => {
            setIsLoading(true);
            const data = await getAISuggestions(customer, restaurants);
            setSuggestions(data);
            setIsLoading(false);
        };
        fetchSuggestions();
    }, [customer, restaurants]);

    if (isLoading) {
        return <div className="bg-slate-800 rounded-lg p-6 text-center text-slate-400 animate-pulse">Curating personalized tips for you...</div>;
    }

    if (!suggestions || suggestions.length === 0) {
        return null;
    }

    return (
        <div className="my-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center"><SparklesIcon className="text-indigo-400 mr-2 h-5 w-5"/> Just for You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {suggestions.map((s, i) => (
                    <div key={i} className="bg-slate-800 p-4 rounded-lg border border-slate-700/50">
                        <p className="font-semibold text-indigo-400 text-sm">{s.restaurantName}</p>
                        <p className="text-slate-300 mt-1">{s.suggestion}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};


interface CustomerViewProps {
    customer: Customer;
    setCustomer: React.Dispatch<React.SetStateAction<Customer>>;
    restaurants: Restaurant[];
    activeAds: (RestaurantAd & { restaurantName: string })[];
    messages: MessagesState;
    onSendMessage: (restaurantId: string, text: string) => void;
    onSelectRestaurant: (restaurantId: string) => void;
    onToggleFollow: (restaurantId: string) => void;
    onGameEnd: (points: number) => void;
    onMessageRestaurant: (restaurant: Restaurant) => void;
    onMessageClick: (restaurant: Restaurant) => void;
    addNotification: (message: string) => void;
    addAlert: (message: string, type: AlertMessage['type']) => void;
    onSendReferral: (email: string) => void;
    onCheckIn: (restaurantId: string) => void;
    onScanQRCode: () => void;
    onLikePost: (postId: string) => void;
    onAddComment: (postId: string, text: string) => void;
    onShowPromotionalAd: (ad: (RestaurantAd & { restaurantName: string })) => void;
}

const getTodayDateString = () => new Date().toISOString().split('T')[0];
const DAILY_GAME_LIMIT = 50;

export const CustomerView: React.FC<CustomerViewProps> = ({ 
    customer, setCustomer, restaurants, activeAds, messages, onSendMessage, 
    onSelectRestaurant, onToggleFollow,
    onGameEnd, onMessageRestaurant, onMessageClick,
    addNotification, addAlert, onSendReferral, onCheckIn, onScanQRCode,
    onLikePost, onAddComment, onShowPromotionalAd
}) => {
    const [isGameModalOpen, setGameModalOpen] = useState(false);
    const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
    const [isLoadingAI, setIsLoadingAI] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState<'discover' | 'feed' | 'messages' | 'challenges' | 'referrals' | 'payments'>('discover');
    const [feedPosts, setFeedPosts] = useState<(Post & { restaurantName: string; restaurantImageUrl: string; })[] | null>(null);
    const [isFeedLoading, setIsFeedLoading] = useState(false);
    const [referralEmail, setReferralEmail] = useState('');
    const [displayedAd, setDisplayedAd] = useState<(RestaurantAd & { restaurantName: string }) | null>(null);

    const fetchAIData = useCallback(async () => {
        setIsLoadingAI(true);
        const visitedNames = restaurants
            .filter(r => customer.visitedRestaurantIds.includes(r.id))
            .map(r => r.name);

        const rec = await getRestaurantRecommendation(customer.preferences, visitedNames, restaurants);
        
        setRecommendation(rec);
        setIsLoadingAI(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [customer.preferences.length, customer.visitedRestaurantIds.length, restaurants.length]);

     useEffect(() => {
        if (activeAds.length > 0) {
            const randomIndex = Math.floor(Math.random() * activeAds.length);
            setDisplayedAd(activeAds[randomIndex]);
        } else {
            setDisplayedAd(null);
        }
    }, [activeAds]);

    useEffect(() => {
        if(activeTab === 'discover') {
            fetchAIData();
        }
    }, [fetchAIData, activeTab]);
    
    // Trigger for promotional ad popup
    useEffect(() => {
        if ((activeTab === 'discover' || activeTab === 'feed') && activeAds.length > 0) {
            const now = Date.now();
            const COOLDOWN = 60000; // 60 seconds

            if (!customer.lastAdShownTimestamp || (now - customer.lastAdShownTimestamp > COOLDOWN)) {
                const timer = setTimeout(async () => {
                    const adToShow = await getPromotionalAd(customer, activeAds);
                    if (adToShow) {
                        onShowPromotionalAd(adToShow);
                        setCustomer(c => ({ ...c, lastAdShownTimestamp: now }));
                    }
                }, 4000); // Show ad after 4 seconds
                return () => clearTimeout(timer);
            }
        }
    }, [activeTab, customer, activeAds, onShowPromotionalAd, setCustomer]);


    useEffect(() => {
        const generateFeed = async () => {
            if (activeTab === 'feed') {
                setIsFeedLoading(true);
                const followedRestaurants = restaurants.filter(r => customer.followedRestaurantIds.includes(r.id));
                const rankedPostIds = await getPersonalizedFeed(customer, followedRestaurants);

                const allPosts = followedRestaurants
                    .flatMap(restaurant =>
                      restaurant.posts.map(post => ({
                        ...post,
                        restaurantName: restaurant.name,
                        restaurantImageUrl: restaurant.imageUrl,
                      }))
                    );

                if (rankedPostIds) {
                    const postMap = new Map(allPosts.map(p => [p.id, p]));
                    const sortedPosts = rankedPostIds.map(id => postMap.get(id)).filter(Boolean) as (Post & { restaurantName: string; restaurantImageUrl: string; })[];
                    setFeedPosts(sortedPosts);
                } else {
                    const chronoSortedPosts = allPosts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
                    setFeedPosts(chronoSortedPosts);
                }
                setIsFeedLoading(false);
            }
        };
        generateFeed();
    }, [activeTab, customer, restaurants]);

    const handleFindNearbyOffers = () => {
        if (!navigator.geolocation) {
            addAlert("Geolocation is not supported by your browser.", 'error');
            return;
        }

        const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
            const R = 6371; // Radius of the earth in km
            const dLat = (lat2 - lat1) * Math.PI / 180;
            const dLon = (lon2 - lon1) * Math.PI / 180;
            const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                      Math.sin(dLon / 2) * Math.sin(dLon / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return R * c; // Distance in km
        };

        navigator.geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;
            let closestRestaurant: Restaurant | null = null;
            let minDistance = Infinity;

            restaurants.forEach(r => {
                if (r.monthlyFeePaid && r.coordinates) {
                    const distance = getDistance(latitude, longitude, r.coordinates.lat, r.coordinates.lng);
                    if (distance < minDistance) {
                        minDistance = distance;
                        closestRestaurant = r;
                    }
                }
            });

            if (closestRestaurant && minDistance < 1) { // 1km radius
                addNotification(`You’re near ${closestRestaurant.name}! Why not stop by for a treat?`);
            } else {
                addAlert("No partner restaurants are nearby right now. Keep exploring!", 'info');
            }
        }, () => {
            addAlert("Unable to retrieve your location. Please enable location services.", 'error');
        });
    };
    
    const handleReferralSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (referralEmail) {
            onSendReferral(referralEmail);
            setReferralEmail('');
        }
    };


    const filteredRestaurants = restaurants
      .filter(r => r.monthlyFeePaid)
      .filter(restaurant => 
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
    const isNewDay = customer.lastPlayedDate !== getTodayDateString();
    const gamesLeftToday = isNewDay ? DAILY_GAME_LIMIT : DAILY_GAME_LIMIT - customer.gamesPlayedToday;
    const canPlayGames = gamesLeftToday > 0;

    const TabButton: React.FC<{
        tab: 'discover' | 'feed' | 'messages' | 'challenges' | 'referrals' | 'payments',
        label: string,
        children?: React.ReactNode
    }> = ({ tab, label, children }) => (
        <button 
            onClick={() => setActiveTab(tab)} 
            className={`flex-grow sm:flex-grow-0 px-3 py-2 text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${activeTab === tab ? 'border-b-2 border-indigo-500 text-white' : 'text-slate-400 hover:text-white'}`}
        >
            {children}
            {label}
        </button>
    );
      
    return (
        <div className="container mx-auto p-4">
            
            <div className="border-b border-slate-700 mb-6 flex flex-wrap">
                <TabButton tab="discover" label="Discover" />
                <TabButton tab="feed" label="News Feed" />
                <TabButton tab="messages" label="Messages"><MessagesIcon className="w-4 h-4" /></TabButton>
                <TabButton tab="challenges" label="Challenges"><TrophyIcon className="w-4 h-4" /></TabButton>
                <TabButton tab="referrals" label="Referrals"><ShareIcon className="w-4 h-4" /></TabButton>
                <TabButton tab="payments" label="Payments"><ReceiptIcon className="w-4 h-4" /></TabButton>
            </div>

            <div className="mb-8">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-grow">
                        <input
                            type="text"
                            placeholder="Search restaurants or cuisines..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-slate-700/50 border border-slate-600 rounded-full py-3 pl-10 pr-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
                        />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                            </svg>
                        </div>
                    </div>
                        <button onClick={onScanQRCode} className="flex-shrink-0 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-5 rounded-full transition-colors">
                        <QRIcon className="w-5 h-5"/>
                        <span className="text-sm">Scan QR</span>
                    </button>
                    <button onClick={handleFindNearbyOffers} className="flex-shrink-0 flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-5 rounded-full transition-colors">
                        <LocationIcon className="w-5 h-5"/>
                        <span className="text-sm">Find Nearby Offers</span>
                    </button>
                </div>
            </div>
            
            {activeTab === 'discover' && (
                <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="md:col-span-2">
                        <RecommendationCard recommendation={recommendation} isLoading={isLoadingAI} />
                    </div>
                    <div className="bg-slate-800 rounded-lg p-6 flex flex-col justify-center items-center">
                        <h3 className="text-md font-semibold text-white mb-2">Your Loyalty Points</h3>
                        <div className="flex items-center text-3xl font-bold text-yellow-400 mb-4">
                            <StarIcon className="w-7 h-7 mr-2"/>
                            {customer.points}
                        </div>
                        <p className="text-sm text-center text-slate-400 mb-4">Redeem points for meals directly from a restaurant's menu.</p>
                        <button 
                            onClick={() => setGameModalOpen(true)}
                            disabled={!canPlayGames}
                            className="bg-yellow-500 text-slate-900 font-bold text-sm py-3 px-6 rounded-full w-full hover:bg-yellow-400 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-70">
                            {canPlayGames ? `Play Games (${gamesLeftToday} left)` : 'No games left today'}
                        </button>
                    </div>
                </div>
                
                <AdBanner ad={displayedAd} isLoading={false}/>

                <AISuggestions customer={customer} restaurants={restaurants} />

                <div className="mt-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredRestaurants.length > 0 ? (
                            filteredRestaurants.map(restaurant => (
                                <RestaurantCard
                                    key={restaurant.id}
                                    restaurant={restaurant}
                                    onCheckIn={onCheckIn}
                                    hasVisited={customer.visitedRestaurantIds.includes(restaurant.id)}
                                    onMessageClick={onMessageClick}
                                    onSelectRestaurant={onSelectRestaurant}
                                    isFollowed={customer.followedRestaurantIds.includes(restaurant.id)}
                                    onToggleFollow={onToggleFollow}
                                />
                            ))
                        ) : (
                            <p className="text-slate-400 col-span-full text-center py-8">
                                No restaurants found matching your search.
                            </p>
                        )}
                    </div>
                </div>
                </>
            )}

            {activeTab === 'feed' && (
                <NewsFeed
                    posts={feedPosts}
                    isLoading={isFeedLoading}
                    onLikePost={onLikePost}
                    onAddComment={onAddComment}
                    currentCustomerId={customer.id}
                />
            )}
            
            {activeTab === 'messages' && (
                <div className="max-w-2xl mx-auto space-y-3">
                    <h2 className="text-2xl font-bold text-white mb-4">Your Conversations</h2>
                    {Object.keys(messages).length > 0 ? (
                        Object.keys(messages).map(restaurantId => {
                            const restaurant = restaurants.find(r => r.id === restaurantId);
                            const conversation = messages[restaurantId];
                            const lastMessage = conversation[conversation.length - 1];
                            if (!restaurant) return null;
                            
                            return (
                                <div key={restaurantId} onClick={() => onMessageClick(restaurant)} className="bg-slate-800 p-4 rounded-lg flex items-center justify-between cursor-pointer hover:bg-slate-700/50 transition-colors">
                                    <div className="flex items-center">
                                        <img src={restaurant.imageUrl} alt={restaurant.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                                        <div>
                                            <p className="font-semibold text-white">{restaurant.name}</p>
                                            {lastMessage && (
                                                <p className="text-sm text-slate-400 truncate max-w-xs">
                                                    <span className="font-medium">{lastMessage.sender === 'customer' ? 'You: ' : ''}</span>
                                                    {lastMessage.text}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    {lastMessage && <p className="text-xs text-slate-500 flex-shrink-0 ml-4">{new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>}
                                </div>
                            );
                        })
                    ) : (
                        <p className="text-slate-400 text-center py-8">You have no messages yet. Start a conversation from a restaurant's page!</p>
                    )}
                </div>
            )}

            {activeTab === 'challenges' && (
                <div className="max-w-2xl mx-auto space-y-4">
                    <h2 className="text-2xl font-bold text-white mb-4">Your Challenges</h2>
                    {customer.challenges.length > 0 ? (
                        customer.challenges.map(challenge => (
                            <div key={challenge.id} className={`bg-slate-800 p-5 rounded-lg border-l-4 ${challenge.isCompleted ? 'border-green-500' : 'border-indigo-500'}`}>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-white">{challenge.title}</h3>
                                        <p className="text-sm text-slate-400 mt-1">{challenge.description}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0 ml-4">
                                        <p className="font-bold text-yellow-400 text-lg">+{challenge.rewardPoints} pts</p>
                                    </div>
                                </div>
                                {!challenge.isCompleted ? (
                                    <div className="mt-4">
                                        <div className="flex justify-between text-sm text-slate-300 mb-1">
                                            <span>Progress</span>
                                            <span>{challenge.currentProgress} / {challenge.goal}</span>
                                        </div>
                                        <div className="w-full bg-slate-700 rounded-full h-2.5">
                                            <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${(challenge.currentProgress / challenge.goal) * 100}%` }}></div>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-sm font-semibold text-green-400 mt-4">Completed!</p>
                                )}
                            </div>
                        ))
                    ) : (
                       <p className="text-slate-400 text-center py-8">No challenges available right now. Check back soon!</p>
                    )}
                </div>
            )}
            
            {activeTab === 'referrals' && (
                <div className="max-w-2xl mx-auto space-y-6">
                    <div className="bg-slate-800 p-6 rounded-lg text-center">
                        <h2 className="text-2xl font-bold text-white mb-2">Refer a Friend, Get Rewarded!</h2>
                        <p className="text-slate-400 mb-4">Share your code with friends. When they sign up, you both get bonus points!</p>
                        <div className="bg-slate-900 border-2 border-dashed border-indigo-500 rounded-lg p-4 inline-block">
                            <span className="text-2xl font-bold text-indigo-400 tracking-widest">{customer.referralCode}</span>
                        </div>
                    </div>
                     <div className="bg-slate-800 p-6 rounded-lg">
                        <h3 className="text-lg font-bold text-white mb-4">Send an Invite</h3>
                        <form onSubmit={handleReferralSubmit} className="flex flex-col sm:flex-row gap-3">
                             <input
                                type="email"
                                placeholder="Enter friend's email"
                                value={referralEmail}
                                onChange={(e) => setReferralEmail(e.target.value)}
                                required
                                className="flex-grow bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                             />
                             <button type="submit" className="bg-indigo-600 text-white font-semibold py-2 px-6 rounded-md text-sm hover:bg-indigo-500">
                                Send Invite
                             </button>
                        </form>
                     </div>
                      <div className="bg-slate-800 p-6 rounded-lg">
                        <h3 className="text-lg font-bold text-white mb-4">Your Referrals</h3>
                        {customer.referrals.length > 0 ? (
                           <ul className="space-y-3">
                                {customer.referrals.map((ref, index) => (
                                    <li key={index} className="bg-slate-700/50 p-3 rounded-md flex justify-between items-center">
                                        <p className="text-slate-300">{ref.friendEmail}</p>
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${ref.status === 'completed' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                                            {ref.status}
                                        </span>
                                    </li>
                                ))}
                           </ul>
                        ) : (
                           <p className="text-slate-400 text-center py-4">You haven't referred anyone yet. Start sharing!</p>
                        )}
                      </div>
                </div>
            )}


            {activeTab === 'payments' && (
                <div className="max-w-2xl mx-auto space-y-3">
                    <h2 className="text-2xl font-bold text-white mb-4">Your Payment History</h2>
                    {customer.payments.length > 0 ? (
                        customer.payments.slice().reverse().map(payment => (
                            <div key={payment.id} className="bg-slate-800 p-4 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-white">{payment.restaurantName}</p>
                                    <p className="text-sm text-slate-400">{new Date(payment.timestamp).toLocaleDateString()}</p>
                                </div>
                                <p className="font-bold text-green-400">GHS {payment.amount.toFixed(2)}</p>
                            </div>
                        ))
                    ) : (
                        <p className="text-slate-400 text-center py-8">You have not made any payments yet.</p>
                    )}
                </div>
            )}

            {isGameModalOpen && (
                <GameModal
                    onClose={() => setGameModalOpen(false)}
                    onGameEnd={onGameEnd}
                    restaurants={restaurants}
                />
            )}
        </div>
    );
};