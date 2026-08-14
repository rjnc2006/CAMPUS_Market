import React, { useState } from 'react';
import { 
  BookOpen, 
  Tag, 
  Heart, 
  Sparkles, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Edit3, 
  Eye, 
  PlusCircle, 
  ArrowUpRight, 
  TrendingUp, 
  Check, 
  X, 
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import { BookListing, Offer, SellerInfo } from '../types';

interface StudentDashboardProps {
  currentUser: SellerInfo;
  myListings: BookListing[];
  savedBooks: BookListing[];
  offers: Offer[];
  onOpenSellModal: () => void;
  onEditListing: (book: BookListing) => void;
  onDeleteListing: (bookId: string) => void;
  onUpdateOfferStatus: (offerId: string, status: Offer['status']) => void;
  onSelectBook: (book: BookListing) => void;
  onContactSeller: (book: BookListing) => void;
  recommendedBooks: BookListing[];
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  currentUser,
  myListings,
  savedBooks,
  offers,
  onOpenSellModal,
  onEditListing,
  onDeleteListing,
  onUpdateOfferStatus,
  onSelectBook,
  onContactSeller,
  recommendedBooks
}) => {
  const [activeTab, setActiveTab] = useState<'listings' | 'requests' | 'recommendations'>('listings');
  const [listingFilter, setListingFilter] = useState<'all' | 'active' | 'sold' | 'pending'>('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Statistics calculation
  const totalEarned = myListings
    .filter(b => b.status === 'sold')
    .reduce((acc, b) => acc + b.price, 1250); // with baseline demo earnings

  const totalSaved = savedBooks.reduce((acc, b) => acc + (b.originalPrice - b.price), 2100);

  const activeCount = myListings.filter(b => b.status === 'active').length;
  const soldCount = myListings.filter(b => b.status === 'sold').length;

  const filteredMyListings = myListings.filter(b => {
    if (listingFilter === 'all') return true;
    return b.status === listingFilter;
  });

  const myOffersReceived = offers.filter(o => o.sellerId === currentUser.id);
  const myOffersMade = offers.filter(o => o.buyerId === currentUser.id);

  return (
    <div className="py-8 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Welcome & Profile Header */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-500/40"
              />
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900 absolute -bottom-1 -right-1" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-display">
                  Welcome back, {currentUser.name}!
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                  {currentUser.year}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {currentUser.major} • {currentUser.college}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="dashboard-new-listing-btn"
              onClick={onOpenSellModal}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-600/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              List New Book
            </button>
          </div>
        </div>

        {/* 4 Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Total Earned</span>
              <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-display mt-2">
              ₹{totalEarned}
            </div>
            <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
              +14% this semester
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Active Listings</span>
              <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-display mt-2">
              {activeCount} Books
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              {soldCount} books sold
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Money Saved</span>
              <div className="w-7 h-7 rounded-lg bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-display mt-2">
              ₹{totalSaved}
            </div>
            <span className="text-[11px] text-purple-600 font-semibold mt-1 block">
              Buying peer-to-peer
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Successful Swaps</span>
              <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-display mt-2">
              {currentUser.completedExchanges} Swaps
            </div>
            <span className="text-[11px] text-amber-600 font-semibold mt-1 block">
              ⭐ {currentUser.rating} Rating
            </span>
          </div>

        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="border-b border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <button
            id="dashboard-tab-listings"
            onClick={() => setActiveTab('listings')}
            className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'listings'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Tag className="w-4 h-4" />
            My Listings ({myListings.length})
          </button>

          <button
            id="dashboard-tab-requests"
            onClick={() => setActiveTab('requests')}
            className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'requests'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Heart className="w-4 h-4" />
            My Requests &amp; Offers ({savedBooks.length + offers.length})
          </button>

          <button
            id="dashboard-tab-recommendations"
            onClick={() => setActiveTab('recommendations')}
            className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'recommendations'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-purple-500" />
            AI Recommendations ({recommendedBooks.length})
          </button>
        </div>

        {/* TAB 1: MY LISTINGS */}
        {activeTab === 'listings' && (
          <div className="space-y-6">
            
            {/* Status Filter Pills */}
            <div className="flex items-center gap-2">
              {(['all', 'active', 'sold', 'pending'] as const).map(filter => (
                <button
                  key={filter}
                  onClick={() => setListingFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-colors ${
                    listingFilter === filter
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Listings Grid */}
            {filteredMyListings.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  No listings found under &ldquo;{listingFilter}&rdquo;
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  List a textbook now to start connecting with buyers on your campus.
                </p>
                <button
                  onClick={onOpenSellModal}
                  className="mt-4 px-5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
                >
                  List a Book
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMyListings.map(book => (
                  <div
                    key={book.id}
                    className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-44 bg-slate-100 dark:bg-slate-800">
                        <img
                          src={book.imageUrl}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                        <span className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          book.status === 'active'
                            ? 'bg-emerald-500 text-white'
                            : book.status === 'sold'
                            ? 'bg-slate-800 text-white'
                            : 'bg-amber-500 text-white'
                        }`}>
                          {book.status}
                        </span>
                      </div>

                      <div className="p-4 space-y-2">
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                          {book.title}
                        </h4>
                        <p className="text-xs text-slate-500 truncate">{book.author}</p>
                        <div className="flex items-center justify-between text-xs pt-1">
                          <span className="font-extrabold text-slate-900 dark:text-white">
                            {book.currency}{book.price}
                          </span>
                          <span className="text-slate-400">
                            {book.views} views • {book.saves} saves
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 pt-0 border-t border-slate-100 dark:border-slate-800 mt-2 flex items-center justify-between gap-2">
                      <button
                        onClick={() => onSelectBook(book)}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 transition-colors"
                        title="View details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => onEditListing(book)}
                        className="flex-1 py-1.5 px-3 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-100 transition-colors flex items-center justify-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit
                      </button>

                      <button
                        onClick={() => setDeleteConfirmId(book.id)}
                        className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors"
                        title="Delete listing"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Delete confirmation bar */}
                    {deleteConfirmId === book.id && (
                      <div className="p-3 bg-rose-50 dark:bg-rose-950/80 border-t border-rose-200 text-xs flex items-center justify-between">
                        <span className="text-rose-800 dark:text-rose-200 font-semibold">
                          Confirm delete?
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              onDeleteListing(book.id);
                              setDeleteConfirmId(null);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold"
                          >
                            Delete
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(null)}
                            className="px-2 py-1 rounded-lg bg-slate-200 text-slate-700 font-semibold"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            )}

          </div>
        )}

        {/* TAB 2: MY REQUESTS & OFFERS */}
        {activeTab === 'requests' && (
          <div className="space-y-8">
            
            {/* Offers Received */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-indigo-600" />
                Offers Received on Your Listings ({myOffersReceived.length})
              </h3>

              {myOffersReceived.length === 0 ? (
                <p className="text-xs text-slate-500 italic">No incoming offers at the moment.</p>
              ) : (
                <div className="space-y-3">
                  {myOffersReceived.map(offer => (
                    <div
                      key={offer.id}
                      className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={offer.buyerAvatar}
                          alt={offer.buyerName}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-slate-900 dark:text-white">
                              {offer.buyerName}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              offered <strong className="text-indigo-600">₹{offer.offeredPrice}</strong> (Listed for ₹{offer.originalPrice})
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                            Book: <span className="font-semibold">{offer.bookTitle}</span>
                          </p>
                          {offer.message && (
                            <p className="text-xs text-slate-500 italic mt-1">&ldquo;{offer.message}&rdquo;</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                        {offer.status === 'pending' ? (
                          <>
                            <button
                              onClick={() => onUpdateOfferStatus(offer.id, 'accepted')}
                              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" />
                              Accept Offer
                            </button>
                            <button
                              onClick={() => onUpdateOfferStatus(offer.id, 'declined')}
                              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold"
                            >
                              Decline
                            </button>
                          </>
                        ) : (
                          <span className={`px-3 py-1 rounded-xl text-xs font-bold capitalize ${
                            offer.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                          }`}>
                            {offer.status}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Wishlist */}
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500" />
                Saved Wishlist Textbooks ({savedBooks.length})
              </h3>

              {savedBooks.length === 0 ? (
                <p className="text-xs text-slate-500 italic">You haven&apos;t saved any books yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {savedBooks.map(book => (
                    <div
                      key={book.id}
                      onClick={() => onSelectBook(book)}
                      className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex gap-3 cursor-pointer hover:shadow-md transition-shadow"
                    >
                      <img
                        src={book.imageUrl}
                        alt={book.title}
                        className="w-16 h-20 object-cover rounded-xl shrink-0"
                      />
                      <div className="min-w-0 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {book.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 truncate">{book.author}</p>
                          <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 mt-1 block">
                            {book.currency}{book.price}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400">{book.campus}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 3: AI RECOMMENDATIONS */}
        {activeTab === 'recommendations' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold text-indigo-950 dark:text-indigo-200">
                  Personalized for {currentUser.major} ({currentUser.year})
                </h3>
                <p className="text-xs text-indigo-800/80 dark:text-indigo-300/80 mt-0.5">
                  These textbooks are curated automatically by correlating your department syllabus with top rated peer listings at {currentUser.campus}.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedBooks.map(book => (
                <div
                  key={book.id}
                  onClick={() => onSelectBook(book)}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div className="flex gap-3.5">
                    <img
                      src={book.imageUrl}
                      alt={book.title}
                      className="w-18 h-24 object-cover rounded-xl shrink-0 group-hover:scale-105 transition-transform"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold mb-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        {book.matchScore || 94}% Fit
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-indigo-600">
                        {book.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">{book.author}</p>
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white mt-1 block">
                        {book.currency}{book.price}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-500 text-[11px]">
                      Seller: {book.seller.name}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onContactSeller(book);
                      }}
                      className="px-3 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold"
                    >
                      Contact
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
