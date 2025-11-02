import React, { useState } from 'react';
import { Restaurant, MenuItem } from '../types';
import { MtnIcon } from './icons/MtnIcon';
import { VodafoneIcon } from './icons/VodafoneIcon';
import { AirtelTigoIcon } from './icons/AirtelTigoIcon';
import { CardIcon } from './icons/CardIcon';
import { CashIcon } from './icons/CashIcon';
import { StarIcon } from './icons/StarIcon';
import { TicketIcon } from './icons/TicketIcon';

interface OrderItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  restaurant: Restaurant;
  item: MenuItem;
  actionType: 'buy' | 'redeem' | 'discount';
  customerPoints: number;
}

type PaymentMethod = 'cash' | 'momo' | 'card';

export const OrderItemModal: React.FC<OrderItemModalProps> = ({ isOpen, onClose, onConfirm, restaurant, item, actionType, customerPoints }) => {
  const [activePaymentMethod, setActivePaymentMethod] = useState<PaymentMethod>('cash');
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  if (!isOpen) return null;

  let title = '';
  let finalAmount = item.price;
  let pointsUsed = 0;
  let requiresPayment = true;

  if (actionType === 'redeem' && item.redeemablePoints) {
    title = `Redeem ${item.name}`;
    finalAmount = 0;
    pointsUsed = item.redeemablePoints;
    requiresPayment = false;
  } else if (actionType === 'discount' && item.discount) {
    title = `Buy ${item.name} with Discount`;
    finalAmount = item.price - item.discount.discountValue;
    pointsUsed = item.discount.pointsCost;
    requiresPayment = true;
  } else {
    title = `Buy ${item.name}`;
    requiresPayment = true;
  }

  const handleConfirm = async () => {
    setPaymentStatus('processing');
    await new Promise(resolve => setTimeout(resolve, 2000));
    setPaymentStatus('success');
    await new Promise(resolve => setTimeout(resolve, 1500));
    onConfirm();
  };
  
  const MethodButton = ({ method, label, children }: { method: PaymentMethod, label: string, children: React.ReactNode }) => (
    <button 
      onClick={() => setActivePaymentMethod(method)}
      className={`flex-1 p-3 text-sm font-semibold rounded-md flex items-center justify-center transition-colors ${activePaymentMethod === method ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
    >
      {children}
      <span className="ml-2">{label}</span>
    </button>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity">
      <div className="bg-slate-800 text-white rounded-lg shadow-2xl w-full max-w-md mx-4 transform transition-all">
        {paymentStatus !== 'idle' ? (
          <div className="p-8 flex flex-col items-center justify-center h-80">
            {paymentStatus === 'processing' ? (
              <>
                <div className="w-16 h-16 border-4 border-t-indigo-500 border-slate-600 rounded-full animate-spin"></div>
                <h3 className="text-xl font-bold mt-4">Processing Transaction...</h3>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-8 h-8 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mt-4">Transaction Successful!</h3>
              </>
            )}
          </div>
        ) : (
          <>
            <div className="p-6 border-b border-slate-700 flex justify-between items-center">
              <h2 className="text-xl font-bold">{title}</h2>
              <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
            </div>

            <div className="p-6">
              <div className="bg-slate-700/50 p-4 rounded-lg mb-6">
                <div className="flex justify-between items-center text-lg">
                  <span className="font-semibold text-slate-300">{item.name}</span>
                  <span className="font-bold text-white">GHS {item.price.toFixed(2)}</span>
                </div>
                {pointsUsed > 0 && (
                  <div className={`flex justify-between items-center mt-2 ${actionType === 'redeem' ? 'text-green-400' : 'text-yellow-400'}`}>
                    <span className="text-sm">{actionType === 'redeem' ? 'Points Redeemed' : 'Discount Applied'}</span>
                    <span className="text-sm font-semibold flex items-center">
                      -{pointsUsed} <StarIcon className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                )}
                {actionType === 'discount' && item.discount && (
                    <div className="flex justify-between items-center mt-1 text-green-400">
                         <span className="text-sm">Cash Discount</span>
                         <span className="text-sm font-semibold">- GHS {item.discount.discountValue.toFixed(2)}</span>
                    </div>
                )}
                <div className="border-t border-slate-600 my-3"></div>
                <div className="flex justify-between items-center text-xl font-bold">
                  <span className="text-indigo-400">Total Due:</span>
                  <span className="text-white">GHS {finalAmount.toFixed(2)}</span>
                </div>
              </div>

              {requiresPayment && (
                <>
                  <p className="text-sm font-semibold text-slate-300 mb-3">Choose Payment Method:</p>
                  <div className="flex gap-2 mb-6">
                    <MethodButton method="cash" label="Cash"><CashIcon className="w-5 h-5"/></MethodButton>
                    <MethodButton method="momo" label="Mobile"><MtnIcon className="w-5 h-5"/></MethodButton>
                    <MethodButton method="card" label="Card"><CardIcon className="w-5 h-5"/></MethodButton>
                  </div>
                   {activePaymentMethod === 'cash' && <p className="text-center text-xs text-slate-400">Please pay the amount at the counter.</p>}
                   {activePaymentMethod === 'momo' && <p className="text-center text-xs text-slate-400">You will receive a payment prompt on your phone.</p>}
                   {activePaymentMethod === 'card' && <p className="text-center text-xs text-slate-400">Card payment will be processed at the terminal.</p>}
                </>
              )}

              <div className="mt-6">
                <button
                  onClick={handleConfirm}
                  className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-full focus:outline-none focus:shadow-outline w-full transition-colors"
                >
                  {requiresPayment ? `Pay GHS ${finalAmount.toFixed(2)}` : 'Confirm Redemption'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
