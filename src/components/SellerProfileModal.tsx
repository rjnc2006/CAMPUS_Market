import React from 'react';
import { 
  X, 
  Star, 
  ShieldCheck, 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  MapPin, 
  GraduationCap, 
  Heart,
  MessageCircle
} from 'lucide-react';
import { BookListing, SellerInfo } from '../types';

interface SellerProfileModalProps {
  seller: SellerInfo | null;
  isOpen: boolean;
  onClose: () => void;
  sellerBooks: BookListing[];
  onSelectBook: (book: BookListing) => void;
}

export const SellerProfileModal: React.FC<SellerProfileModalProps> = ({
  seller,
  isOpen,
  onClose,
  sellerBooks,
  onSelectBook
}) => {
  if (!isOpen || !seller) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col">
        
        {/* Profile Header Banner */}
        <div className="relative h-28 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-700 p-4 flex items-start justify-end">
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Info Row */}
        <div className="px-6 pb-6 pt-0 relative flex-1 overflow-y-auto space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12">
            <div className="flex items-end gap-4">
              <div className="relative">
                <img
                  src={seller.avatar}
                  alt={seller.name}
                  className="w-20 h-20 rounded-3xl object-cover ring-4 ring-white dark:ring-slate-900 shadow-lg"
                />
                {seller.verified && (
                  <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-1 rounded-full ring-2 ring-white dark:ring-slate-900">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>

              <div className="pb-1">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                  {seller.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
                  {seller.major} • {seller.year}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Student
              </span>
            </div>
          </div>

          {/* Key Stats Bar */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-center">
            <div>
              <div className="flex items-center justify-center gap-1 text-amber-500 font-extrabold text-base">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{seller.rating}</span>
              </div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold">
                Rating
              </span>
            </div>

            <div className="border-x border-slate-200 dark:border-slate-700">
              <div className="text-base font-extrabold text-slate-900 dark:text-white">
                {seller.completedExchanges}
              </div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold">
                Exchanges
              </span>
            </div>

            <div>
              <div className="text-base font-extrabold text-indigo-600 dark:text-indigo-400">
                {seller.responseTime || '< 15m'}
              </div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold">
                Response
              </span>
            </div>
          </div>

          {/* College & Bio */}
          <div className="space-y-1 text-xs">
            <span className="text-slate-400 font-semibold block">Campus Affiliation</span>
            <p className="text-slate-800 dark:text-slate-200 flex items-center gap-1.5 font-medium">
              <MapPin className="w-4 h-4 text-indigo-500" />
              {seller.college} (Campus: {seller.campus})
            </p>
            <p className="text-slate-500 text-[11px] pt-1">
              Member since {seller.joinedDate || 'August 2024'} • Typically exchanges books at Central Library &amp; Cafeteria
            </p>
          </div>

          {/* Active Listings from this Seller */}
          <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display flex items-center justify-between">
              <span>Active Listings ({sellerBooks.length})</span>
            </h4>

            {sellerBooks.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No other active listings from this seller currently.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sellerBooks.map(b => (
                  <div
                    key={b.id}
                    onClick={() => {
                      onClose();
                      onSelectBook(b);
                    }}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer flex gap-3 items-center bg-white dark:bg-slate-800/80"
                  >
                    <img
                      src={b.imageUrl}
                      alt={b.title}
                      className="w-12 h-16 object-cover rounded-lg shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h5 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {b.title}
                      </h5>
                      <p className="text-[10px] text-slate-400 truncate">{b.condition} Condition</p>
                      <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 mt-1 block">
                        {b.currency}{b.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
