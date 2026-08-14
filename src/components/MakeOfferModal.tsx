import React, { useState } from 'react';
import { 
  X, 
  DollarSign, 
  Sparkles, 
  MapPin, 
  Check, 
  AlertCircle,
  Tag
} from 'lucide-react';
import { BookListing, Offer, SellerInfo } from '../types';

interface MakeOfferModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: BookListing | null;
  currentUser: SellerInfo;
  onSubmitOffer: (newOffer: Offer) => void;
}

export const MakeOfferModal: React.FC<MakeOfferModalProps> = ({
  isOpen,
  onClose,
  book,
  currentUser,
  onSubmitOffer
}) => {
  const [offeredPrice, setOfferedPrice] = useState<string>(book ? String(Math.round(book.price * 0.85)) : '300');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!isOpen || !book) return null;

  const numOffered = Number(offeredPrice) || 0;
  const discountFromListing = Math.round(((book.price - numOffered) / book.price) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (numOffered <= 0) {
      setError('Please enter a valid offer amount.');
      return;
    }
    if (numOffered > book.price * 1.5) {
      setError('Offer cannot be excessively higher than the listed price.');
      return;
    }

    const offer: Offer = {
      id: `offer-${Date.now()}`,
      bookId: book.id,
      bookTitle: book.title,
      bookImage: book.imageUrl,
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      buyerAvatar: currentUser.avatar,
      buyerCollege: currentUser.college,
      sellerId: book.seller.id,
      sellerName: book.seller.name,
      offeredPrice: numOffered,
      originalPrice: book.price,
      message: message.trim() || `Hi ${book.seller.name}! I'd like to offer ₹${numOffered} for your "${book.title}". Available to pick up on campus.`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    onSubmitOffer(offer);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/30">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <DollarSign className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">
              Make an Offer
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Book Mini Summary */}
        <div className="p-5 space-y-5">
          
          <div className="flex gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
            <img
              src={book.imageUrl}
              alt={book.title}
              className="w-14 h-18 object-cover rounded-xl shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {book.title}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Seller: {book.seller.name} ({book.campus})
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-xs text-slate-500">Listed Price:</span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {book.currency}{book.price}
                </span>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Your Proposed Price (₹) *
              </label>
              
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-extrabold text-sm">
                  ₹
                </span>
                <input
                  id="offer-price-input"
                  type="number"
                  value={offeredPrice}
                  onChange={(e) => setOfferedPrice(e.target.value)}
                  placeholder="300"
                  required
                  className="w-full pl-8 pr-4 py-2.5 text-base font-extrabold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Quick suggestion percentage chips */}
              <div className="flex gap-2 mt-2">
                {[0.9, 0.85, 0.75].map((factor, idx) => {
                  const suggested = Math.round(book.price * factor);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setOfferedPrice(String(suggested))}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-950 hover:text-purple-600 transition-colors"
                    >
                      ₹{suggested} (-{Math.round((1 - factor) * 100)}%)
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Note to Seller (Optional)
              </label>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. Can pick up today at Central Library staircase around 4 PM..."
                className="w-full p-3 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                id="submit-offer-btn"
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-95 text-white text-xs font-bold shadow-md shadow-purple-600/25 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                Send Offer (₹{numOffered})
              </button>
            </div>

          </form>

        </div>

      </div>
    </div>
  );
};
