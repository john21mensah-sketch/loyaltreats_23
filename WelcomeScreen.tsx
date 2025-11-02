import React, { useState } from 'react';
import { UserIcon } from './icons/UserIcon';
import { BuildingStorefrontIcon } from './icons/BuildingStorefrontIcon';

interface WelcomeScreenProps {
  onLogin: (details: { name: string; password?: string, age?: number; email?: string; location?: string, referralCode?: string }, userType: 'customer' | 'restaurant', authAction: 'signIn' | 'signUp') => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onLogin }) => {
  const [selectedType, setSelectedType] = useState<'customer' | 'restaurant' | null>(null);
  const [authAction, setAuthAction] = useState<'signIn' | 'signUp' | null>(null);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [referralCode, setReferralCode] = useState('');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && password.trim() && selectedType && authAction) {
        if (authAction === 'signUp' && password !== confirmPassword) {
            alert("Passwords do not match. Please try again.");
            return;
        }

        const details = {
            name: name.trim(),
            password,
            age: age ? parseInt(age, 10) : undefined,
            email: email.trim() || undefined,
            location: location.trim() || undefined,
            referralCode: referralCode.trim() || undefined,
        };
        onLogin(details, selectedType, authAction);
    }
  };

  const renderRoleSelection = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-wide mb-2">
        Welcome to Loyalty<span className="text-indigo-400">Eats</span>
      </h1>
      <p className="text-slate-400 mb-12 max-w-md">The future of dining loyalty. Please select your role to begin.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        <button onClick={() => setSelectedType('customer')} className="bg-slate-800/50 p-8 rounded-lg border border-slate-700 hover:border-indigo-500 hover:bg-slate-800 transition-all transform hover:-translate-y-1">
          <UserIcon className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white">I'm a Customer</h2>
          <p className="text-slate-400 mt-2">Discover restaurants, play games, and earn rewards.</p>
        </button>
        <button onClick={() => setSelectedType('restaurant')} className="bg-slate-800/50 p-8 rounded-lg border border-slate-700 hover:border-indigo-500 hover:bg-slate-800 transition-all transform hover:-translate-y-1">
          <BuildingStorefrontIcon className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white">I'm a Restaurant</h2>
          <p className="text-slate-400 mt-2">Engage customers, post updates, and grow your business.</p>
        </button>
      </div>
    </div>
  );

  const renderActionSelection = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <div className="w-full max-w-md">
            <button onClick={() => setSelectedType(null)} className="text-indigo-400 hover:text-indigo-300 mb-8 text-sm flex items-center">
                &larr; Back to role selection
            </button>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-wide mb-2">
                Hello, {selectedType === 'customer' ? 'Foodie' : 'Partner'}!
            </h1>
            <p className="text-slate-400 mb-12">Do you have an account with us?</p>
            <div className="flex flex-col sm:flex-row gap-6 w-full">
                <button onClick={() => setAuthAction('signIn')} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-4 rounded-lg transition-colors text-lg">
                    Sign In
                </button>
                <button onClick={() => setAuthAction('signUp')} className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-4 px-4 rounded-lg transition-colors text-lg">
                    Sign Up
                </button>
            </div>
        </div>
    </div>
  );
  
  const renderAuthForm = () => (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
         <button onClick={() => setAuthAction(null)} className="text-indigo-400 hover:text-indigo-300 mb-6 text-sm flex items-center">
             &larr; Back
         </button>
        <form onSubmit={handleSubmit} className="bg-slate-800 shadow-2xl rounded-lg px-8 pt-6 pb-8">
            <h2 className="text-2xl font-bold text-white text-center mb-2">
                {authAction === 'signIn' ? 'Welcome Back!' : 'Create Your Profile'}
            </h2>
            <p className="text-center text-slate-400 mb-8">
                Enter your details to {authAction === 'signIn' ? 'log in' : 'get started'}.
            </p>
          <div className="mb-4">
            <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="name">
              {selectedType === 'customer' ? 'Your Name' : 'Restaurant Name'}
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={selectedType === 'customer' ? "e.g., Alex" : "e.g., The Gourmet Place"}
              className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
              required
              autoFocus
            />
          </div>

          <div className="mb-4">
            <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
              required
            />
          </div>

          {authAction === 'signUp' && (
            <div className="mb-6">
                <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="confirmPassword">
                Confirm Password
                </label>
                <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••••"
                className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
                required
                />
            </div>
          )}


          {selectedType === 'customer' && authAction === 'signUp' && (
            <>
              <div className="mb-4">
                <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="age">
                  Age
                </label>
                <input
                  id="age"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g., 25"
                  className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g., alex@example.com"
                  className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="location">
                  Location
                </label>
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Accra, Ghana"
                  className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="referralCode">
                  Referral Code (Optional)
                </label>
                <input
                  id="referralCode"
                  type="text"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  placeholder="e.g., FRIEND-CODE-123"
                  className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-full focus:outline-none focus:shadow-outline transition-colors"
          >
            {authAction === 'signIn' ? 'Sign In' : 'Create Profile'}
          </button>
           <p className="text-center text-xs text-slate-500 mt-4">
                {authAction === 'signIn' 
                    ? "Don't have an account? Go back and select Sign Up." 
                    : "Already have an account? Go back and select Sign In."}
            </p>
        </form>
      </div>
    </div>
  );

  if (!selectedType) {
      return renderRoleSelection();
  }
  if (!authAction) {
      return renderActionSelection();
  }
  return renderAuthForm();
};

export default WelcomeScreen;