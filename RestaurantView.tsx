
import React, { useState, useEffect } from 'react';
import { Restaurant, MessagesState, Post, MenuItem, Service, Customer, ReviewSummary, RestaurantAd, Payment } from '../types';
import { ChatModal } from './ChatModal';
import { PaymentModal } from './PaymentModal';
import { PencilIcon } from './icons/PencilIcon';
import { TrashIcon } from './icons/TrashIcon';
import { StarIcon } from './icons/StarIcon';
import { ChartBarIcon } from './icons/ChartBarIcon';
import { TicketIcon } from './icons/TicketIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { QRCodeDisplay } from './QRCodeDisplay';
import { QRIcon } from './icons/QRIcon';
import { getReviewSummary } from '../services/geminiService';
import { ChatBubbleLeftRightIcon } from './icons/ChatBubbleLeftRightIcon';
import { MegaphoneIcon } from './icons/MegaphoneIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface RestaurantRegistrationProps {
    onRegister: (name: string, cuisine: string, imageUrl: string, isTrial: boolean) => void;
    existingData?: Restaurant | null;
}

const RestaurantRegistrationForm: React.FC<RestaurantRegistrationProps> = ({ onRegister, existingData }) => {
    const [restaurantName, setRestaurantName] = useState(existingData?.name || '');
    const [cuisineType, setCuisineType] = useState(existingData?.cuisine && existingData.cuisine !== 'New Cuisine' ? existingData.cuisine : '');
    const [previewUrl, setPreviewUrl] = useState(existingData?.imageUrl || '');
    
    const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
    const [registrationData, setRegistrationData] = useState<{name: string, cuisine: string, imageUrl: string} | null>(null);

    const handleSubscribeNow = () => {
         if (restaurantName && cuisineType) {
            setRegistrationData({ name: restaurantName, cuisine: cuisineType, imageUrl: previewUrl });
            setPaymentModalOpen(true);
        }
    };

    const handleStartTrial = () => {
        if (restaurantName && cuisineType) {
            onRegister(restaurantName, cuisineType, previewUrl, true);
        }
    };

    const handlePaymentSuccess = () => {
        if (registrationData) {
            onRegister(registrationData.name, registrationData.cuisine, registrationData.imageUrl, false);
        }
        setPaymentModalOpen(false);
    };
    
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (previewUrl && !previewUrl.startsWith('https://picsum.photos')) {
                URL.revokeObjectURL(previewUrl);
            }
            setPreviewUrl(URL.createObjectURL(file));
        }
    };
    
    useEffect(() => {
        return () => {
            if (previewUrl && !previewUrl.startsWith('https://picsum.photos')) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    return (
        <>
            <div className="container mx-auto p-4 flex justify-center items-center min-h-[70vh]">
                <div className="w-full max-w-lg">
                    <form onSubmit={(e) => e.preventDefault()} className="bg-slate-800 shadow-2xl rounded-lg px-8 pt-6 pb-8 mb-4">
                        <h2 className="text-2xl font-bold text-white text-center mb-4">Join LoyaltyEats</h2>
                        <p className="text-center text-slate-400 mb-8">Register your restaurant to reach thousands of loyal customers.</p>
                        <div className="mb-4">
                            <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="restaurantName">
                                Restaurant Name
                            </label>
                            <input
                                className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500 disabled:opacity-50"
                                id="restaurantName"
                                type="text"
                                placeholder="e.g., The Gourmet Place"
                                value={restaurantName}
                                onChange={(e) => setRestaurantName(e.target.value)}
                                required
                                disabled={!!existingData?.name}
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="cuisineType">
                                Cuisine Type
                            </label>
                            <input
                                className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
                                id="cuisineType"
                                type="text"
                                placeholder="e.g., Italian, Mexican, etc."
                                value={cuisineType}
                                onChange={(e) => setCuisineType(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="restaurantImage">
                                Restaurant Image
                            </label>
                            <div className="mt-2 flex items-center gap-x-4">
                                {previewUrl ? (
                                    <img src={previewUrl} alt="Restaurant preview" className="h-14 w-14 object-cover rounded-md" />
                                ) : (
                                    <div className="h-14 w-14 bg-slate-700 rounded-md flex items-center justify-center text-slate-500">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                                        </svg>
                                    </div>
                                )}
                                <div className="w-full">
                                     <label htmlFor="restaurantImageFile" className="cursor-pointer bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold py-2 px-4 rounded-md w-full text-center block transition-colors">
                                        Upload Image
                                    </label>
                                    <input
                                        id="restaurantImageFile"
                                        name="restaurantImageFile"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="hidden"
                                    />
                                    <p className="text-xs text-slate-500 mt-1">PNG, JPG, GIF recommended.</p>
                                </div>
                            </div>
                        </div>
                         <div className="space-y-4">
                             <button
                                className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-full focus:outline-none focus:shadow-outline w-full transition-colors"
                                type="button"
                                onClick={handleStartTrial}
                            >
                                Start 3-Week Free Trial
                            </button>
                             <button
                                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-full focus:outline-none focus:shadow-outline w-full transition-colors"
                                type="button"
                                onClick={handleSubscribeNow}
                            >
                                Subscribe Now (GHS 1,199/month)
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <PaymentModal 
                isOpen={isPaymentModalOpen}
                onClose={() => setPaymentModalOpen(false)}
                onPaymentSuccess={handlePaymentSuccess}
                amount={1199}
            />
        </>
    );
};

interface RestaurantDashboardProps {
    restaurant: Restaurant;
    customer: Customer;
    messages: MessagesState;
    onSendMessage: (text: string) => void;
    onAddPost: (text: string) => void;
    onDeletePost: (postId: string) => void;
    onUpdateMenu: (updatedMenu: MenuItem[]) => void;
    onUpdateServices: (updatedServices: Service[]) => void;
    onPostAd: (adData: Omit<RestaurantAd, 'id' | 'restaurantId' | 'isActive'>) => void;
}

const MenuEditorModal: React.FC<{
    item: MenuItem | null; // null for new item
    onClose: () => void;
    onSave: (item: MenuItem) => void;
}> = ({ item, onClose, onSave }) => {
    const [name, setName] = useState(item?.name || '');
    const [description, setDescription] = useState(item?.description || '');
    const [price, setPrice] = useState(item?.price?.toString() || '');
    const [redeemablePoints, setRedeemablePoints] = useState(item?.redeemablePoints?.toString() || '');
    const [discountPoints, setDiscountPoints] = useState(item?.discount?.pointsCost?.toString() || '');
    const [discountValue, setDiscountValue] = useState(item?.discount?.discountValue?.toString() || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const updatedItem: MenuItem = {
            name,
            description,
            price: parseFloat(price),
            redeemablePoints: redeemablePoints ? parseInt(redeemablePoints) : undefined,
            discount: (discountPoints && discountValue) 
                ? { pointsCost: parseInt(discountPoints), discountValue: parseFloat(discountValue) }
                : undefined,
        };
        onSave(updatedItem);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-slate-800 text-white rounded-lg shadow-2xl p-6 w-full max-w-lg mx-4">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">{item ? 'Edit Menu Item' : 'Add New Menu Item'}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl font-bold">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="itemName" className="block text-sm font-medium text-slate-300">Name</label>
                        <input type="text" id="itemName" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <div>
                        <label htmlFor="itemDesc" className="block text-sm font-medium text-slate-300">Description</label>
                        <textarea id="itemDesc" value={description} onChange={e => setDescription(e.target.value)} required rows={3} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="itemPrice" className="block text-sm font-medium text-slate-300">Price (GHS)</label>
                            <input type="number" id="itemPrice" value={price} onChange={e => setPrice(e.target.value)} required step="0.01" className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                        </div>
                        <div>
                            <label htmlFor="itemRedeem" className="block text-sm font-medium text-slate-300">Redeem Points</label>
                            <input type="number" id="itemRedeem" value={redeemablePoints} onChange={e => setRedeemablePoints(e.target.value)} placeholder="e.g., 500" className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                        </div>
                    </div>
                    <fieldset className="border border-slate-600 p-4 rounded-md">
                        <legend className="text-sm font-medium text-slate-300 px-2">Discount (Optional)</legend>
                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label htmlFor="discountPoints" className="block text-sm font-medium text-slate-400">Points Cost</label>
                                <input type="number" id="discountPoints" value={discountPoints} onChange={e => setDiscountPoints(e.target.value)} placeholder="e.g., 100" className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                            </div>
                             <div>
                                <label htmlFor="discountValue" className="block text-sm font-medium text-slate-400">Discount (GHS)</label>
                                <input type="number" id="discountValue" value={discountValue} onChange={e => setDiscountValue(e.target.value)} placeholder="e.g., 15" step="0.01" disabled={!discountPoints} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50" />
                            </div>
                        </div>
                    </fieldset>
                    <div className="flex justify-end gap-3 pt-4">
                        <button type="button" onClick={onClose} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md">Cancel</button>
                        <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-md">Save Item</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const ServiceEditorModal: React.FC<{
    service: Service | null;
    onClose: () => void;
    onSave: (service: Service) => void;
}> = ({ service, onClose, onSave }) => {
    const [name, setName] = useState(service?.name || '');
    const [description, setDescription] = useState(service?.description || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const updatedService: Service = {
            id: service?.id || `service-${Date.now()}`,
            name,
            description,
        };
        onSave(updatedService);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-slate-800 text-white rounded-lg shadow-2xl p-6 w-full max-w-lg mx-4">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">{service?.id ? 'Edit Service' : 'Add New Service'}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl font-bold">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="serviceName" className="block text-sm font-medium text-slate-300">Service Name</label>
                        <input type="text" id="serviceName" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <div>
                        <label htmlFor="serviceDesc" className="block text-sm font-medium text-slate-300">Description</label>
                        <textarea id="serviceDesc" value={description} onChange={e => setDescription(e.target.value)} required rows={3} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <button type="button" onClick={onClose} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md">Cancel</button>
                        <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-md">Save Service</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const AdCreatorModal: React.FC<{
    onClose: () => void;
    onPublish: (adData: Omit<RestaurantAd, 'id' | 'restaurantId' | 'isActive'>) => void;
}> = ({ onClose, onPublish }) => {
    const [headline, setHeadline] = useState('');
    const [body, setBody] = useState('');
    const [duration, setDuration] = useState<'1' | '7' | '30'>('7');
    const [imageUrl, setImageUrl] = useState('');
    const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);

    const AD_PRICES = { '1': 50, '7': 300, '30': 1000 };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setPaymentModalOpen(true);
    };

    const handlePaymentSuccess = () => {
        const startDate = new Date();
        const endDate = new Date();
        endDate.setDate(startDate.getDate() + parseInt(duration));

        onPublish({
            headline,
            body,
            imageUrl,
            startDate,
            endDate,
        });
        setPaymentModalOpen(false);
        onClose();
    };
    
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (imageUrl) { URL.revokeObjectURL(imageUrl); }
            setImageUrl(URL.createObjectURL(file));
        }
    };

    return (
        <>
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-slate-800 text-white rounded-lg shadow-2xl p-6 w-full max-w-lg mx-4">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">Create New Advertisement</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl font-bold">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="adHeadline" className="block text-sm font-medium text-slate-300">Headline</label>
                        <input type="text" id="adHeadline" value={headline} onChange={e => setHeadline(e.target.value)} required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="e.g., 50% Off All Pizzas!" />
                    </div>
                    <div>
                        <label htmlFor="adBody" className="block text-sm font-medium text-slate-300">Body</label>
                        <textarea id="adBody" value={body} onChange={e => setBody(e.target.value)} required rows={3} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="Describe your offer or event."/>
                    </div>
                     <div>
                        <label className="block text-slate-300 text-sm font-bold mb-2">Ad Image (Optional)</label>
                        <div className="mt-2 flex items-center gap-x-4">
                            {imageUrl ? ( <img src={imageUrl} alt="Ad preview" className="h-14 w-14 object-cover rounded-md" />) : 
                            (<div className="h-14 w-14 bg-slate-700 rounded-md flex items-center justify-center text-slate-500">
                                <MegaphoneIcon className="w-6 h-6"/>
                            </div>)}
                            <label htmlFor="adImageFile" className="cursor-pointer bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold py-2 px-4 rounded-md transition-colors">
                                Upload Image
                            </label>
                            <input id="adImageFile" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Ad Duration</label>
                        <div className="grid grid-cols-3 gap-2">
                           {Object.entries(AD_PRICES).map(([days, price]) => (
                               <button key={days} type="button" onClick={() => setDuration(days as '1' | '7' | '30')} className={`p-3 text-center rounded-md transition-colors ${duration === days ? 'bg-indigo-600 text-white' : 'bg-slate-700 hover:bg-slate-600'}`}>
                                   <p className="font-bold">{days} Day{days !== '1' ? 's' : ''}</p>
                                   <p className="text-xs">GHS {price}</p>
                               </button>
                           ))}
                        </div>
                     </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <button type="button" onClick={onClose} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md">Cancel</button>
                        <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-md">Publish Ad (GHS {AD_PRICES[duration]})</button>
                    </div>
                </form>
            </div>
        </div>
        {isPaymentModalOpen && (
            <PaymentModal 
                isOpen={isPaymentModalOpen}
                onClose={() => setPaymentModalOpen(false)}
                onPaymentSuccess={handlePaymentSuccess}
                amount={AD_PRICES[duration]}
            />
        )}
        </>
    );
};


const StatCard: React.FC<{ label: string; value: string | number; children: React.ReactNode; }> = ({ label, value, children }) => (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg flex items-center">
        <div className="p-3 bg-slate-700/50 rounded-full mr-4">
            {children}
        </div>
        <div>
            <h3 className="text-indigo-400 font-semibold text-xs uppercase tracking-wider">{label}</h3>
            <p className="text-2xl font-bold text-white mt-1">{value}</p>
        </div>
    </div>
);


const RestaurantDashboard: React.FC<RestaurantDashboardProps> = ({ restaurant, customer, messages, onSendMessage, onAddPost, onDeletePost, onUpdateMenu, onUpdateServices, onPostAd }) => {
    const [isChatOpen, setChatOpen] = useState(false);
    const [newPostText, setNewPostText] = useState('');
    const [activeTab, setActiveTab] = useState<'overview' | 'posts' | 'menu' | 'services' | 'bookings' | 'insights' | 'qrcodes' | 'advertisements'>('overview');

    const [isMenuEditorOpen, setMenuEditorOpen] = useState(false);
    const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);
    const [editingMenuItemOriginalName, setEditingMenuItemOriginalName] = useState<string | null>(null);

    const [isServiceEditorOpen, setServiceEditorOpen] = useState(false);
    const [editingService, setEditingService] = useState<Service | null>(null);
    
    const [isAdCreatorOpen, setAdCreatorOpen] = useState(false);
    
    const [reviewSummary, setReviewSummary] = useState<ReviewSummary | null>(null);
    const [isSummaryLoading, setIsSummaryLoading] = useState(false);

    useEffect(() => {
        if (activeTab === 'insights' && restaurant.ratings.length > 0 && !reviewSummary) {
            const fetchSummary = async () => {
                setIsSummaryLoading(true);
                const summary = await getReviewSummary(restaurant.ratings);
                setReviewSummary(summary);
                setIsSummaryLoading(false);
            };
            fetchSummary();
        }
    }, [activeTab, restaurant.ratings, reviewSummary]);

    const handlePostSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPostText.trim()) {
            onAddPost(newPostText.trim());
            setNewPostText('');
        }
    };
    
    const handleAddNewMenuItem = () => {
        setEditingMenuItem({ name: '', description: '', price: 0 });
        setEditingMenuItemOriginalName(null);
        setMenuEditorOpen(true);
    };

    const handleEditMenuItem = (item: MenuItem) => {
        setEditingMenuItem({ ...item });
        setEditingMenuItemOriginalName(item.name);
        setMenuEditorOpen(true);
    };

    const handleDeleteMenuItem = (itemName: string) => {
        if (window.confirm(`Are you sure you want to delete "${itemName}"?`)) {
            const updatedMenu = restaurant.menu.filter(item => item.name !== itemName);
            onUpdateMenu(updatedMenu);
        }
    };

    const handleSaveMenuItem = (updatedItem: MenuItem) => {
        let updatedMenu;
        if (editingMenuItemOriginalName) {
            updatedMenu = restaurant.menu.map(item => item.name === editingMenuItemOriginalName ? updatedItem : item);
        } else {
            updatedMenu = [...restaurant.menu, updatedItem];
        }
        onUpdateMenu(updatedMenu);
        setMenuEditorOpen(false);
        setEditingMenuItem(null);
        setEditingMenuItemOriginalName(null);
    };

    const handleAddNewService = () => {
        setEditingService(null);
        setServiceEditorOpen(true);
    };

    const handleEditService = (service: Service) => {
        setEditingService(service);
        setServiceEditorOpen(true);
    };

    const handleDeleteService = (serviceId: string) => {
        if (window.confirm(`Are you sure you want to delete this service?`)) {
            const updatedServices = restaurant.services.filter(s => s.id !== serviceId);
            onUpdateServices(updatedServices);
        }
    };

    const handleSaveService = (serviceToSave: Service) => {
        let updatedServices;
        const isEditing = restaurant.services.some(s => s.id === serviceToSave.id);

        if (isEditing) {
            updatedServices = restaurant.services.map(s => s.id === serviceToSave.id ? serviceToSave : s);
        } else {
            updatedServices = [...restaurant.services, serviceToSave];
        }
        onUpdateServices(updatedServices);
        setServiceEditorOpen(false);
        setEditingService(null);
    };
    
    const handleDownloadQRCode = (canvasId: string, filename: string) => {
        const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
        if (canvas) {
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = dataUrl;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    const conversation = messages[restaurant.id] || [];
    const hasMessages = conversation.length > 0;
    const lastMessage = hasMessages ? conversation[conversation.length - 1] : null;

    const averageRating = restaurant.ratings.length > 0
        ? (restaurant.ratings.reduce((sum, rating) => sum + rating.stars, 0) / restaurant.ratings.length).toFixed(1)
        : 'N/A';
    
    const sortedPosts = [...restaurant.posts].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    const sortedBookings = [...restaurant.bookings].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const sortedAds = [...(restaurant.ads || [])].sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());


    // Customer Insights Calculations
    const totalVisits = customer.payments.filter(p => p.restaurantName === restaurant.name).length;
    
    const restaurantRedemptions: Payment[] = customer.payments.filter(p => 
      p.restaurantName === restaurant.name && 
      p.pointsUsed && p.pointsUsed > 0 &&
      p.itemName
    );
    
    const topDishes = restaurantRedemptions.reduce((acc, redemption) => {
        if(redemption.itemName) {
            acc[redemption.itemName] = (acc[redemption.itemName] || 0) + 1;
        }
        return acc;
    }, {} as Record<string, number>);
    
    const sortedTopDishes = Object.entries(topDishes).sort(([, a], [, b]) => b - a);
    
    const trialDaysRemaining = restaurant.trialEndsAt ? Math.ceil((new Date(restaurant.trialEndsAt).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : 0;
    const isOnTrial = trialDaysRemaining > 0;
    
    const baseURL = window.location.origin;

    const TabButton: React.FC<{ tab: 'overview' | 'posts' | 'menu' | 'services' | 'bookings' | 'insights' | 'qrcodes' | 'advertisements', label: string }> = ({ tab, label }) => (
        <button
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition-colors ${
            activeTab === tab ? 'bg-slate-800 text-indigo-400' : 'bg-transparent text-slate-400 hover:bg-slate-800/50'
          }`}
        >
          {label}
        </button>
    );

    return (
        <div className="container mx-auto p-4">
             <div className="flex flex-col sm:flex-row items-center mb-6 bg-slate-800/50 p-6 rounded-lg">
                <img 
                    src={restaurant.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(restaurant.name)}&background=4f46e5&color=fff&size=128`} 
                    alt={restaurant.name} 
                    className="w-20 h-20 rounded-full object-cover mr-0 sm:mr-6 mb-4 sm:mb-0 border-4 border-indigo-500"
                />
                <div>
                    <h2 className="text-3xl font-bold text-white text-center sm:text-left">Welcome, {restaurant.name}!</h2>
                    <p className="text-indigo-300 text-center sm:text-left">{restaurant.cuisine}</p>
                </div>
            </div>
            
            {isOnTrial && (
                <div className="bg-yellow-500/20 border border-yellow-500 text-yellow-300 p-4 rounded-lg mb-6 text-center text-sm">
                    You are currently on a free trial. You have <strong>{trialDaysRemaining} days</strong> remaining.
                </div>
            )}
            
            <div className="border-b border-slate-700 mb-6">
                <TabButton tab="overview" label="Overview" />
                <TabButton tab="posts" label="Posts" />
                <TabButton tab="menu" label="Menu" />
                <TabButton tab="services" label="Services" />
                <TabButton tab="advertisements" label="Ads" />
                <TabButton tab="bookings" label="Bookings" />
                <TabButton tab="insights" label="Insights" />
                <TabButton tab="qrcodes" label="QR Codes" />
            </div>

            {activeTab === 'overview' && (
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                         <StatCard label="Average Rating" value={averageRating}>
                            <StarIcon className="w-6 h-6 text-yellow-400" />
                         </StatCard>
                         <StatCard label="Total Posts" value={restaurant.posts.length}>
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-green-400"><path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" /></svg>
                         </StatCard>
                         <StatCard label="Menu Items" value={restaurant.menu.length}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-sky-400"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
                         </StatCard>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 bg-slate-800 p-6 rounded-lg shadow-lg">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-indigo-400 font-semibold text-lg">Recent Posts</h3>
                                <button onClick={() => setActiveTab('posts')} className="text-sm text-indigo-400 hover:text-indigo-300">View All &rarr;</button>
                            </div>
                             <div className="space-y-4">
                                {sortedPosts.length > 0 ? sortedPosts.slice(0, 2).map(post => (
                                    <div key={post.id} className="bg-slate-700/50 p-4 rounded-lg">
                                        <p className="text-slate-300 text-sm">{post.text}</p>
                                        <p className="text-xs text-slate-500 mt-2">{new Date(post.timestamp).toLocaleString()}</p>
                                    </div>
                                )) : <p className="text-slate-400 text-center py-8">You haven't made any posts yet.</p>}
                            </div>
                        </div>

                        <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
                            <h3 className="text-indigo-400 font-semibold text-lg mb-4">Customer Messages</h3>
                            {hasMessages ? (
                                <div>
                                    <button
                                        onClick={() => setChatOpen(true)}
                                        className="w-full flex flex-col items-start bg-slate-700/50 p-3 rounded-lg hover:bg-slate-700 transition-colors text-left"
                                    >
                                        <div className="w-full flex items-center justify-between">
                                            <span className="font-semibold text-white text-sm">Conversation with {customer.name}</span>
                                            <span className="text-xs bg-indigo-600 text-white rounded-full px-2 py-0.5">{conversation.length}</span>
                                        </div>
                                        {lastMessage && (
                                            <p className="text-xs text-slate-400 mt-2 truncate w-full">
                                                <span className="font-medium">{lastMessage.sender === 'customer' ? `${customer.name}: ` : 'You: '}</span>
                                                {lastMessage.text}
                                            </p>
                                        )}
                                    </button>
                                </div>
                            ) : (
                                <p className="text-slate-400 mt-4 text-sm text-center py-8">No messages yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
            
            {activeTab === 'posts' && (
                <div className="max-w-3xl mx-auto">
                    <div className="bg-slate-800 p-6 rounded-lg shadow-lg mb-6">
                        <h3 className="text-indigo-400 font-semibold text-lg mb-4">Post an Update</h3>
                        <form onSubmit={handlePostSubmit}>
                            <textarea
                                className="w-full bg-slate-700/50 border border-slate-600 rounded-md p-2 text-white placeholder-slate-400"
                                rows={4}
                                placeholder="Share news, specials, or updates with your followers..."
                                value={newPostText}
                                onChange={(e) => setNewPostText(e.target.value)}
                            />
                            <button type="submit" className="mt-3 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-indigo-500 disabled:bg-slate-600" disabled={!newPostText.trim()}>
                                Post Update
                            </button>
                        </form>
                    </div>
                    <h3 className="text-indigo-400 font-semibold text-lg mb-4">Your Posts</h3>
                    <div className="space-y-4">
                        {sortedPosts.length > 0 ? sortedPosts.map(post => (
                            <div key={post.id} className="bg-slate-800 p-4 rounded-lg flex justify-between items-start">
                                <div>
                                    <p className="text-slate-300">{post.text}</p>
                                    <p className="text-xs text-slate-500 mt-2">{new Date(post.timestamp).toLocaleString()}</p>
                                </div>
                                <button onClick={() => onDeletePost(post.id)} className="text-slate-500 hover:text-red-500 p-1">
                                    <TrashIcon className="w-5 h-5"/>
                                </button>
                            </div>
                        )) : <p className="text-slate-400 text-center py-8">You haven't made any posts yet.</p>}
                    </div>
                </div>
            )}

            {activeTab === 'menu' && (
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-indigo-400 font-semibold text-lg">Your Menu</h3>
                        <button onClick={handleAddNewMenuItem} className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-indigo-500">
                            Add New Item
                        </button>
                    </div>
                    <div className="space-y-3">
                        {restaurant.menu.length > 0 ? restaurant.menu.map(item => (
                            <div key={item.name} className="bg-slate-800 p-4 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-bold text-white">{item.name} - <span className="text-indigo-300">GHS {item.price.toFixed(2)}</span></p>
                                    <p className="text-sm text-slate-400">{item.description}</p>
                                    {item.redeemablePoints && <p className="text-xs text-green-400">Redeemable: {item.redeemablePoints} pts</p>}
                                    {item.discount && <p className="text-xs text-yellow-400">Discount: {item.discount.pointsCost} pts for GHS {item.discount.discountValue.toFixed(2)} off</p>}
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => handleEditMenuItem(item)} className="text-slate-400 hover:text-indigo-400 p-2"><PencilIcon className="w-5 h-5"/></button>
                                    <button onClick={() => handleDeleteMenuItem(item.name)} className="text-slate-400 hover:text-red-500 p-2"><TrashIcon className="w-5 h-5"/></button>
                                </div>
                            </div>
                        )) : <p className="text-slate-400 text-center py-8">Your menu is empty. Add your first item!</p>}
                    </div>
                </div>
            )}
            
            {activeTab === 'services' && (
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-indigo-400 font-semibold text-lg">Your Services</h3>
                        <button onClick={handleAddNewService} className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-indigo-500">
                            Add New Service
                        </button>
                    </div>
                    <div className="space-y-3">
                        {restaurant.services.length > 0 ? restaurant.services.map(service => (
                            <div key={service.id} className="bg-slate-800 p-4 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-bold text-white">{service.name}</p>
                                    <p className="text-sm text-slate-400">{service.description}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => handleEditService(service)} className="text-slate-400 hover:text-indigo-400 p-2"><PencilIcon className="w-5 h-5"/></button>
                                    <button onClick={() => handleDeleteService(service.id)} className="text-slate-400 hover:text-red-500 p-2"><TrashIcon className="w-5 h-5"/></button>
                                </div>
                            </div>
                        )) : <p className="text-slate-400 text-center py-8">You haven't listed any services yet.</p>}
                    </div>
                </div>
            )}

            {activeTab === 'advertisements' && (
                 <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-indigo-400 font-semibold text-lg">Your Advertisements</h3>
                        <button onClick={() => setAdCreatorOpen(true)} className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-indigo-500">
                            Create New Ad
                        </button>
                    </div>
                    <div className="space-y-3">
                        {sortedAds.length > 0 ? sortedAds.map(ad => {
                            const isActive = new Date() < new Date(ad.endDate);
                            return (
                                <div key={ad.id} className="bg-slate-800 p-4 rounded-lg flex items-center gap-4">
                                    {ad.imageUrl && <img src={ad.imageUrl} alt={ad.headline} className="w-20 h-20 object-cover rounded-md flex-shrink-0"/>}
                                    <div className="flex-grow">
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-bold text-white">{ad.headline}</h4>
                                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${isActive ? 'bg-green-500/20 text-green-300' : 'bg-slate-600/50 text-slate-400'}`}>
                                                {isActive ? 'Active' : 'Expired'}
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-400 mt-1">{ad.body}</p>
                                        <p className="text-xs text-slate-500 mt-2">
                                            Runs until: {new Date(ad.endDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            );
                        }) : <p className="text-slate-400 text-center py-8">You haven't created any ads yet.</p>}
                    </div>
                </div>
            )}

            {activeTab === 'bookings' && (
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-indigo-400 font-semibold text-lg mb-4">Upcoming Reservations</h3>
                    <div className="space-y-3">
                        {sortedBookings.length > 0 ? sortedBookings.map(booking => (
                            <div key={booking.id} className="bg-slate-800 p-4 rounded-lg flex items-center justify-between">
                                <div className="flex items-center">
                                    <div className="bg-indigo-600/20 p-3 rounded-full mr-4"><CalendarIcon className="w-6 h-6 text-indigo-400"/></div>
                                    <div>
                                        <p className="font-bold text-white">{booking.customerName} - Party of {booking.partySize}</p>
                                        <p className="text-sm text-slate-300">{new Date(booking.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at {booking.time}</p>
                                    </div>
                                </div>
                                <span className="text-xs font-semibold bg-green-500/20 text-green-300 px-2 py-1 rounded-full">{booking.status}</span>
                            </div>
                        )) : <p className="text-slate-400 text-center py-8">You have no upcoming bookings.</p>}
                    </div>
                </div>
            )}

            {activeTab === 'insights' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-6">
                        <StatCard label={`Total Visits by ${customer.name}`} value={totalVisits}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-teal-400"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.962a3.75 3.75 0 1 0-5.21-2.062 3.75 3.75 0 0 0 5.21 2.062m-7.5 0a4.5 4.5 0 0 1 6.375-3.24m-6.375 3.24a4.5 4.5 0 0 0 6.375 3.24m-6.375-3.24h6.375m-6.375 3.24v6.375" /></svg>
                        </StatCard>
                        <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
                           <h3 className="text-indigo-400 font-semibold text-lg mb-4 flex items-center"><ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" /> AI Review Insights</h3>
                           {isSummaryLoading ? (
                                <div className="text-center py-8 text-slate-400">
                                    <div className="w-6 h-6 border-2 border-t-indigo-500 border-slate-600 rounded-full animate-spin mx-auto mb-3"></div>
                                    Analyzing feedback...
                                </div>
                           ) : reviewSummary ? (
                                <div className="space-y-4 text-sm">
                                    <div>
                                        <h4 className="font-bold text-green-400 mb-1">Strengths:</h4>
                                        <ul className="list-disc list-inside text-slate-300 space-y-1">
                                            {reviewSummary.strengths.map((s, i) => <li key={i}>{s}</li>)}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-yellow-400 mb-1">Weaknesses:</h4>
                                        <ul className="list-disc list-inside text-slate-300 space-y-1">
                                             {reviewSummary.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sky-400 mb-1">Top Suggestion:</h4>
                                        <p className="text-slate-300">{reviewSummary.suggestedImprovement}</p>
                                    </div>
                                </div>
                           ) : (
                                <p className="text-slate-400 text-center py-8">Not enough review data to generate insights.</p>
                           )}
                        </div>
                    </div>
                     <div className="space-y-6">
                        <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
                            <h3 className="text-indigo-400 font-semibold text-lg mb-4">Top Redeemed Dishes</h3>
                            {sortedTopDishes.length > 0 ? (
                                <ul className="space-y-3">
                                    {sortedTopDishes.map(([name, count], index) => (
                                        <li key={name} className="flex justify-between items-center bg-slate-700/50 p-3 rounded-md">
                                            <div className="flex items-center">
                                                <span className="text-slate-400 font-bold w-6 mr-2">{index + 1}.</span>
                                                <span className="text-white font-semibold">{name}</span>
                                            </div>
                                            <span className="text-indigo-300 font-bold">{count}x</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-slate-400 text-center py-8">No redemptions from this customer yet.</p>
                            )}
                        </div>
                        <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
                            <h3 className="text-indigo-400 font-semibold text-lg mb-4">Recent Redemptions</h3>
                            {restaurantRedemptions.length > 0 ? (
                                <ul className="space-y-3">
                                    {restaurantRedemptions.slice().reverse().map((redemption, index) => (
                                        <li key={index} className="flex items-start justify-between bg-slate-700/50 p-3 rounded-md">
                                        <div className="flex items-center">
                                                <div className="bg-green-500/20 p-2 rounded-full mr-3"><TicketIcon className="w-5 h-5 text-green-400"/></div>
                                                <div>
                                                    <p className="font-semibold text-white">{redemption.itemName}</p>
                                                    <p className="text-xs text-slate-400">{new Date(redemption.timestamp).toLocaleString()}</p>
                                                </div>
                                        </div>
                                        <div className="text-right">
                                                <p className="font-bold text-green-400 text-sm">-{redemption.pointsUsed}</p>
                                                <p className="text-xs text-slate-500">points</p>
                                        </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-slate-400 text-center py-8">No redemption history found.</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
            
            {activeTab === 'qrcodes' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-slate-800 p-6 rounded-lg text-center flex flex-col items-center">
                        <QRIcon className="w-10 h-10 text-indigo-400 mb-2" />
                        <h3 className="text-lg font-bold text-white mb-2">Check-in QR Code</h3>
                        <p className="text-slate-400 text-sm mb-4">Customers scan this to check in and earn points instantly.</p>
                        <QRCodeDisplay id="checkin-qr-canvas" value={`${baseURL}?checkin=${restaurant.id}`} />
                         <button
                            onClick={() => handleDownloadQRCode('checkin-qr-canvas', `${restaurant.name}-check-in-qr.png`)}
                            className="mt-4 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 px-5 rounded-full transition-colors text-sm"
                         >
                            <DownloadIcon className="w-4 h-4" /> Download
                         </button>
                    </div>
                     <div className="bg-slate-800 p-6 rounded-lg text-center flex flex-col items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-indigo-400 mb-2"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>
                        <h3 className="text-lg font-bold text-white mb-2">Profile QR Code</h3>
                        <p className="text-slate-400 text-sm mb-4">Links directly to your restaurant's page in the app.</p>
                        <QRCodeDisplay id="profile-qr-canvas" value={`${baseURL}?profile=${restaurant.id}`} />
                        <button
                            onClick={() => handleDownloadQRCode('profile-qr-canvas', `${restaurant.name}-profile-qr.png`)}
                            className="mt-4 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 px-5 rounded-full transition-colors text-sm"
                         >
                             <DownloadIcon className="w-4 h-4" /> Download
                         </button>
                    </div>
                </div>
            )}
            
            {isMenuEditorOpen && editingMenuItem !== null && (
                <MenuEditorModal
                    item={editingMenuItemOriginalName ? editingMenuItem : null}
                    onClose={() => setMenuEditorOpen(false)}
                    onSave={handleSaveMenuItem}
                />
            )}
            
             {isServiceEditorOpen && (
                <ServiceEditorModal
                    service={editingService}
                    onClose={() => setServiceEditorOpen(false)}
                    onSave={handleSaveService}
                />
            )}

             {isChatOpen && (
                <ChatModal
                    isOpen={isChatOpen}
                    onClose={() => setChatOpen(false)}
                    messages={conversation}
                    onSendMessage={onSendMessage}
                    contactName={customer.name}
                    currentUserType="restaurant"
                />
            )}
            
            {isAdCreatorOpen && (
                <AdCreatorModal 
                    onClose={() => setAdCreatorOpen(false)}
                    onPublish={onPostAd}
                />
            )}
        </div>
    );
};

interface RestaurantViewProps {
    restaurant: Restaurant | null;
    customer: Customer;
    onRegister: (name: string, cuisine: string, imageUrl: string, isTrial: boolean) => void;
    messages: MessagesState;
    onSendMessage: (restaurantId: string, text: string) => void;
    onAddPost: (restaurantId: string, text: string) => void;
    onDeletePost: (restaurantId: string, postId: string) => void;
    onUpdateMenu: (restaurantId: string, menu: MenuItem[]) => void;
    onUpdateServices: (restaurantId: string, services: Service[]) => void;
    onPostAd: (restaurantId: string, adData: Omit<RestaurantAd, 'id' | 'restaurantId' | 'isActive'>) => void;
}

export const RestaurantView: React.FC<RestaurantViewProps> = ({
    restaurant,
    customer,
    onRegister,
    messages,
    onSendMessage,
    onAddPost,
    onDeletePost,
    onUpdateMenu,
    onUpdateServices,
    onPostAd,
}) => {
    if (!restaurant || !restaurant.monthlyFeePaid) {
        return <RestaurantRegistrationForm onRegister={onRegister} existingData={restaurant} />;
    }
    return (
        <RestaurantDashboard
            restaurant={restaurant}
            customer={customer}
            messages={messages}
            onSendMessage={(text) => onSendMessage(restaurant.id, text)}
            onAddPost={(text) => onAddPost(restaurant.id, text)}
            onDeletePost={(postId) => onDeletePost(restaurant.id, postId)}
            onUpdateMenu={(menu) => onUpdateMenu(restaurant.id, menu)}
            onUpdateServices={(services) => onUpdateServices(restaurant.id, services)}
            onPostAd={(adData) => onPostAd(restaurant.id, adData)}
        />
    );
};