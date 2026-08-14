import React from 'react';
import { 
  X, 
  Heart, 
  Share2, 
  Sparkles, 
  MapPin, 
  CheckCircle2, 
  Star, 
  MessageCircle, 
  DollarSign, 
  BookOpen, 
  ShieldCheck, 
  Clock, 
  Award,
  ArrowRight,
  Info
} from 'lucide-react';
import { BookListing, SellerInfo } from '../types';

interface BookDetailsModalProps {
  book: BookListing | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (bookId: string) => void;
  onContactSeller: (book: BookListing) => void;
  onMakeOffer: (book: BookListing) => void;
  onSelectSimilarBook: (book: BookListing) => void;
  allBooks: BookListing[];
  onOpenSellerProfile: (seller: SellerInfo) => void;
}

export const BookDetailsModal: React.FC<BookDetailsModalProps> = ({
  book,
  isOpen,
  onClose,
  isSaved,
  onToggleSave,
  onContactSeller,
  onMakeOffer,
  onSelectSimilarBook,
  allBooks,
  onOpenSellerProfile
}) => {
  if (!isOpen || !book) return null;

  const discountPercent = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);
  const matchScore = book.matchScore || 92;
  const matchReason = book.matchReasons?.[0] || `Matches your ${book.subject} + ${book.courseYear} syllabus requirements.`;

  // Find similar books in same category
  const similarBooks = allBooks
    .filter(b => b.id !== book.id && (b.category === book.category || b.courseYear === book.courseYear))
    .slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-8 animate-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col">
        
        {/* Sticky Modal Top Bar */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-900/80">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              {book.category}
            </span>
            <span>•</span>
            <span>{book.courseYear}</span>
            {book.semester && (
              <>
                <span>•</span>
                <span>{book.semester}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(book.id)}
              className={`p-2 rounded-full border transition-all ${
                isSaved
                  ? 'bg-rose-500 text-white border-rose-500'
                  : 'bg-white dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700 hover:text-rose-500'
              }`}
              aria-label="Save book"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          
          {/* Main Book Hero Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left: Book Cover Image & Condition Badge */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-md border border-slate-200 dark:border-slate-700">
                <img
                  src={book.imageUrl}
                  alt={book.title}
                  className="w-full h-80 object-cover"
                />
                
                {/* Condition Tag */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1.5 shadow-sm">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  {book.condition} Condition
                </div>

                {/* Match Score Badge */}
                <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  {matchScore}% AI Match
                </div>
              </div>

              {/* Hand-off Location Box */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-xs space-y-1">
                <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                  Campus Exchange Location: {book.campus}
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">
                  {book.additionalNotes || 'Direct handoff at university library or campus cafeteria.'}
                </p>
              </div>
            </div>

            {/* Right: Book Details & Actions */}
            <div className="md:col-span-7 space-y-5">
              
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display leading-tight">
                  {book.title}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 font-medium">
                  By <span className="text-slate-900 dark:text-white font-semibold">{book.author}</span>
                  {book.edition && ` • ${book.edition}`}
                </p>
                {book.isbn && (
                  <p className="text-xs text-slate-400 mt-0.5">
                    ISBN: {book.isbn}
                  </p>
                )}
              </div>

              {/* Price Row */}
              <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 flex items-center justify-between">
                <div>
                  <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold block">
                    Student Price
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-display">
                      {book.currency}{book.price}
                    </span>
                    {book.originalPrice > book.price && (
                      <span className="text-sm text-slate-400 line-through">
                        {book.currency}{book.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                {discountPercent > 0 && (
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                    Save {discountPercent}% vs New
                  </div>
                )}
              </div>

              {/* AI Match Breakdown Box */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/50 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                  <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Why This Matched Your Profile ({matchScore}%)</span>
                </div>
                <p className="text-xs text-emerald-900 dark:text-emerald-200/90 leading-relaxed">
                  {matchReason}
                </p>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Item Description
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {book.description}
                </p>
              </div>

              {/* Keyword Tags */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Syllabus Keyword Tags
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {book.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 text-xs font-medium border border-slate-200 dark:border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Primary Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  id="book-details-contact-seller-btn"
                  onClick={() => {
                    onClose();
                    onContactSeller(book);
                  }}
                  className="flex-1 py-3 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-indigo-600/25 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Contact Seller
                </button>

                <button
                  id="book-details-make-offer-btn"
                  onClick={() => {
                    onClose();
                    onMakeOffer(book);
                  }}
                  className="flex-1 py-3 px-5 rounded-xl bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 dark:hover:bg-purple-900 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <DollarSign className="w-4 h-4" />
                  Make an Offer
                </button>
              </div>

            </div>

          </div>

          {/* Seller Profile Card */}
          <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              
              <div 
                onClick={() => onOpenSellerProfile(book.seller)}
                className="flex items-center gap-3.5 cursor-pointer group"
              >
                <div className="relative">
                  <img
                    src={book.seller.avatar}
                    alt={book.seller.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-500/40 group-hover:ring-indigo-500 transition-all"
                  />
                  {book.seller.verified && (
                    <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-0.5 rounded-full ring-2 ring-white dark:ring-slate-900">
                      <ShieldCheck className="w-3 h-3" />
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                      {book.seller.name}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold">
                      Verified Student
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {book.seller.college} • {book.seller.major} ({book.seller.year})
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-xs border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-slate-900 dark:text-white">{book.seller.rating}</span>
                  <span className="text-slate-400">/ 5.0</span>
                </div>
                <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{book.seller.completedExchanges}</span>
                  <span>Exchanges</span>
                </div>
                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-[11px]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{book.seller.responseTime || '< 15m'}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Similar Books Section */}
          {similarBooks.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white font-display">
                Similar Textbooks for {book.courseYear}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {similarBooks.map(simBook => (
                  <div
                    key={simBook.id}
                    onClick={() => onSelectSimilarBook(simBook)}
                    className="p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:shadow-md transition-all cursor-pointer flex gap-3 items-center group"
                  >
                    <img
                      src={simBook.imageUrl}
                      alt={simBook.title}
                      className="w-12 h-16 object-cover rounded-lg shrink-0 group-hover:scale-105 transition-transform"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-indigo-600">
                        {simBook.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 truncate">
                        {simBook.author}
                      </p>
                      <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 mt-1 block">
                        {simBook.currency}{simBook.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
