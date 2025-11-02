import React, { useState } from 'react';
import { MtnIcon } from './icons/MtnIcon';
import { VodafoneIcon } from './icons/VodafoneIcon';
import { AirtelTigoIcon } from './icons/AirtelTigoIcon';
import { CardIcon } from './icons/CardIcon';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
  amount: number;
}

type PaymentMethod = 'momo' | 'card' | 'bank';
type MomoNetwork = 'mtn' | 'vodafone' | 'airteltigo';

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onPaymentSuccess, amount }) => {
  const [activeMethod, setActiveMethod] = useState<PaymentMethod>('momo');
  const [momoNetwork, setMomoNetwork] = useState<MomoNetwork>('mtn');
  const [momoNumber, setMomoNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

  if (!isOpen) return null;

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentStatus('processing');
    await new Promise(resolve => setTimeout(resolve, 2500)); // Simulate API call
    setPaymentStatus('success');
    await new Promise(resolve => setTimeout(resolve, 1500));
    onPaymentSuccess();
  };
  
  const MethodButton = ({ method, label, children }: { method: PaymentMethod, label: string, children: React.ReactNode }) => (
      <button 
        onClick={() => setActiveMethod(method)}
        className={`flex-1 p-3 text-sm font-semibold rounded-md flex items-center justify-center transition-colors ${activeMethod === method ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
       >
        {children}
        <span className="ml-2">{label}</span>
       </button>
  );

  const MomoNetworkButton = ({ network, children }: { network: MomoNetwork, children: React.ReactNode }) => (
      <button 
        type="button"
        onClick={() => setMomoNumber('')}
        className={`p-2 rounded-md transition-all duration-200 ${momoNetwork === network ? 'bg-slate-900 ring-2 ring-indigo-500' : 'bg-slate-700 opacity-60 hover:opacity-100'}`}
       >
        {children}
       </button>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity">
      <div className="bg-slate-800 text-white rounded-lg shadow-2xl w-full max-w-md mx-4 transform transition-all">
        {paymentStatus === 'processing' || paymentStatus === 'success' ? (
           <div className="p-8 flex flex-col items-center justify-center h-80">
                {paymentStatus === 'processing' ? (
                    <>
                        <div className="w-16 h-16 border-4 border-t-indigo-500 border-slate-600 rounded-full animate-spin"></div>
                        <h3 className="text-xl font-bold mt-4">Processing Payment...</h3>
                        <p className="text-slate-400 mt-2">Please wait while we securely process your payment.</p>
                    </>
                ) : (
                     <>
                        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-8 h-8 text-white">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mt-4">Payment Successful!</h3>
                        <p className="text-slate-400 mt-2">Your registration is complete. Redirecting...</p>
                    </>
                )}
           </div>
        ) : (
            <>
            <div className="p-6 border-b border-slate-700 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Complete Your Registration</h2>
                <p className="text-indigo-400 font-semibold">Total Due: GHS {amount.toFixed(2)}</p>
              </div>
              <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
            </div>

            <div className="p-6">
                <div className="flex gap-2 mb-6">
                    <MethodButton method="momo" label="Mobile Money"><MtnIcon className="w-5 h-5"/></MethodButton>
                    <MethodButton method="card" label="Card"><CardIcon className="w-5 h-5"/></MethodButton>
                    <MethodButton method="bank" label="Bank"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 21a9 9 0 0 1-9-9 9 9 0 0 1 9-9 9 9 0 1 1 0 18Zm0-2a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" /><path d="M12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" /></svg></MethodButton>
                </div>
                
                <form onSubmit={handlePayment}>
                {activeMethod === 'momo' && (
                    <div>
                        <div className="grid grid-cols-3 gap-3 mb-4">
                            <MomoNetworkButton network="mtn"><MtnIcon className="w-10 h-10 mx-auto"/></MomoNetworkButton>
                            <MomoNetworkButton network="vodafone"><VodafoneIcon className="w-10 h-10 mx-auto"/></MomoNetworkButton>
                            <MomoNetworkButton network="airteltigo"><AirtelTigoIcon className="w-10 h-10 mx-auto"/></MomoNetworkButton>
                        </div>
                        <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="momoNumber">
                            Mobile Money Number
                        </label>
                        <input
                            className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
                            id="momoNumber"
                            type="tel"
                            placeholder="e.g., 024 123 4567"
                            value={momoNumber}
                            onChange={(e) => setMomoNumber(e.target.value)}
                            required
                        />
                         <p className="text-xs text-slate-500 mt-2">You will receive a prompt on your phone to authorize the payment.</p>
                    </div>
                )}
                {activeMethod === 'card' && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="cardNumber">
                                Card Number
                            </label>
                            <input className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500" id="cardNumber" type="text" placeholder="•••• •••• •••• ••••" required/>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="expiry">
                                    Expiry Date
                                </label>
                                <input className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500" id="expiry" type="text" placeholder="MM / YY" required/>
                            </div>
                             <div>
                                <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="cvv">
                                    CVV
                                </label>
                                <input className="shadow appearance-none border border-slate-700 rounded w-full py-2 px-3 bg-slate-700 text-white leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500" id="cvv" type="text" placeholder="•••" required/>
                            </div>
                        </div>
                    </div>
                )}
                 {activeMethod === 'bank' && (
                    <div className="bg-slate-700/50 p-4 rounded-lg text-sm text-slate-300">
                        <p className="font-bold text-white mb-2">Bank Transfer Instructions</p>
                        <p><span className="font-semibold">Account Name:</span> LoyaltyEats Ghana Ltd.</p>
                        <p><span className="font-semibold">Bank:</span> Ecobank Ghana</p>
                        <p><span className="font-semibold">Account Number:</span> 1234567890123</p>
                        <p><span className="font-semibold">Reference:</span> Your Restaurant Name</p>
                        <p className="mt-3 text-xs text-slate-400">Your account will be activated upon confirmation of payment.</p>
                    </div>
                )}

                <div className="mt-6">
                     <button
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-full focus:outline-none focus:shadow-outline w-full transition-colors"
                        type="submit"
                    >
                       {activeMethod === 'bank' ? 'I Have Paid' : `Pay GHS ${amount.toFixed(2)}`}
                    </button>
                </div>
                </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
