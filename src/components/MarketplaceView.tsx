import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  Grid, 
  List, 
  Heart, 
  MapPin, 
  Sparkles, 
  MessageCircle, 
  Eye, 
  ArrowUpDown, 
  X, 
  BookOpen, 
  Check, 
  Tag
} from 'lucide-react';
import { BookListing, BookCategory, BookCondition } from '../types';
import { CATEGORIES_DATA, CAMPUS_LIST } from '../data/mockData';
import { calculateAIMatch } from '../utils/aiEngine';

interface MarketplaceViewProps {
  books: BookListing[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  savedBookIds: string[];
  onToggleSave: (bookId: string) => void;
  onSelectBook: (book: BookListing) => void;
  onContactSeller: (book: BookListing) => void;
  onOpenSellModal: () => void;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  books,
  searchQuery,
  setSearchQuery,
  savedBookIds,
  onToggleSave,
  onSelectBook,
  onContactSeller,
  onOpenSellModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCondition, setSelectedCondition] = useState<string>('All');
  const [selectedCampus, setSelectedCampus] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(1500);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc' | 'newest'>('relevance');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Compute filtered & scored books
  const processedBooks = useMemo(() => {
    return books
      .map(book => calculateAIMatch(searchQuery, book))
      .filter(({ book }) => {
        // Category
        if (selectedCategory !== 'All' && book.category !== selectedCategory) {
          return false;
        }
        // Condition
        if (selectedCondition !== 'All' && book.condition !== selectedCondition) {
          return false;
        }
        // Campus
        if (selectedCampus !== 'All' && book.campus !== selectedCampus) {
          return false;
        }
        // Course Year
        if (selectedYear !== 'All' && book.courseYear !== selectedYear) {
          return false;
        }
        // Max Price
        if (book.price > maxPrice) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'relevance') {
          return b.score - a.score;
        }
        if (sortBy === 'price-asc') {
          return a.book.price - b.book.price;
        }
        if (sortBy === 'price-desc') {
          return b.book.price - a.book.price;
        }
        if (sortBy === 'newest') {
          return new Date(b.book.createdAt).getTime() - new Date(a.book.createdAt).getTime();
        }
        return 0;
      });
  }, [books, searchQuery, selectedCategory, selectedCondition, selectedCampus, selectedYear, maxPrice, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedCondition('All');
    setSelectedCampus('All');
    setSelectedYear('All');
    setMaxPrice(1500);
    setSearchQuery('');
  };

  const hasActiveFilters = selectedCategory !== 'All' || selectedCondition !== 'All' || selectedCampus !== 'All' || selectedYear !== 'All' || maxPrice < 1500 || searchQuery !== '';

  return (
    <div className="py-8 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Marketplace Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">
              Textbook Marketplace
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Browse {processedBooks.length} textbooks available for on-campus exchange
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSellModal}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <Tag className="w-4 h-4" />
              List a Book
            </button>

            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="lg:hidden px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2"
            >
              <Filter className="w-4 h-4 text-indigo-500" />
              Filters
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-indigo-600" />
              )}
            </button>
          </div>
        </div>

        {/* Main Grid: Sidebar Filters + Products Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Filter Panel (Desktop & Drawer on Mobile) */}
          <aside className={`lg:col-span-3 space-y-6 ${isMobileFilterOpen ? 'block fixed inset-0 z-50 bg-white dark:bg-slate-900 p-6 overflow-y-auto' : 'hidden lg:block'}`}>
            
            {isMobileFilterOpen && (
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-4">
                <span className="font-bold text-lg text-slate-900 dark:text-white">Filters</span>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
                  Filter Listings
                </span>
                {hasActiveFilters && (
                  <button
                    onClick={handleResetFilters}
                    className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Reset All
                  </button>
                )}
              </div>

              {/* Search Within Filter */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                  Search Keywords
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, topic..."
                    className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 block">
                  Category
                </label>
                <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                      selectedCategory === 'All'
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>All Categories</span>
                    {selectedCategory === 'All' && <Check className="w-3 h-3 text-indigo-600" />}
                  </button>
                  {CATEGORIES_DATA.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                        selectedCategory === cat.id
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="truncate">{cat.name}</span>
                      <span className="text-[10px] text-slate-400">({cat.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Max Price
                  </label>
                  <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                    ₹{maxPrice}
                  </span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={1500}
                  step={50}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>₹100</span>
                  <span>₹750</span>
                  <span>₹1500</span>
                </div>
              </div>

              {/* Condition Filter */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 block">
                  Condition
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {['All', 'Brand New', 'Like New', 'Good', 'Fair'].map(cond => (
                    <button
                      key={cond}
                      onClick={() => setSelectedCondition(cond)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs text-center border font-medium transition-all ${
                        selectedCondition === cond
                          ? 'bg-indigo-600 text-white border-indigo-600 font-bold'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>

              {/* Academic Year */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 block">
                  Course / Academic Year
                </label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="All">All Years</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </div>

              {/* Campus Filter */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 block">
                  Campus / College
                </label>
                <select
                  value={selectedCampus}
                  onChange={(e) => setSelectedCampus(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                >
                  {CAMPUS_LIST.map(c => (
                    <option key={c} value={c === 'All Campuses' ? 'All' : c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {isMobileFilterOpen && (
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm"
              >
                Apply Filters ({processedBooks.length} results)
              </button>
            )}

          </aside>

          {/* Listings Display Area */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Top Toolbar: Sorting & View Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
              
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Showing <strong className="text-slate-900 dark:text-white">{processedBooks.length}</strong> items
                </span>
                {searchQuery && (
                  <span className="text-xs px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-medium">
                    &ldquo;{searchQuery}&rdquo;
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                {/* Sort Dropdown */}
                <div className="flex items-center gap-1.5">
                  <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    id="marketplace-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="px-2.5 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none"
                  >
                    <option value="relevance">Best AI Match</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="newest">Newest First</option>
                  </select>
                </div>

                {/* View Switcher */}
                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl p-0.5 bg-slate-50 dark:bg-slate-800">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-lg text-xs ${
                      viewMode === 'grid'
                        ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-xs'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                    aria-label="Grid view"
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-lg text-xs ${
                      viewMode === 'list'
                        ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-xs'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                    aria-label="List view"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>

            {/* Empty State */}
            {processedBooks.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                  No textbooks match your exact filters
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                  Try adjusting your price range, clearing selected category tags, or resetting filters.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-5 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs shadow-md cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              
              /* Grid Layout */
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {processedBooks.map(({ book, score, reason }) => {
                  const isSaved = savedBookIds.includes(book.id);

                  return (
                    <div
                      key={book.id}
                      id={`marketplace-card-${book.id}`}
                      onClick={() => onSelectBook(book)}
                      className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
                    >
                      <div>
                        {/* Book Image */}
                        <div className="relative h-48 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <img
                            src={book.imageUrl}
                            alt={book.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          
                          {/* Heart Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleSave(book.id);
                            }}
                            className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all ${
                              isSaved
                                ? 'bg-rose-500 text-white'
                                : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-rose-500'
                            }`}
                            aria-label="Save listing"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
                          </button>

                          {/* Match Score Badge */}
                          <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-lg bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-bold flex items-center gap-1">
                            <Sparkles className="w-2.5 h-2.5" />
                            {score}% Match
                          </div>
                        </div>

                        {/* Card Info */}
                        <div className="p-4 space-y-2">
                          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                              {book.category}
                            </span>
                            <span>{book.courseYear}</span>
                          </div>

                          <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {book.title}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                            {book.author}
                          </p>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1 pt-1">
                            {book.tags.slice(0, 3).map((tag, idx) => (
                              <span
                                key={idx}
                                className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Card Footer */}
                      <div className="p-4 pt-0">
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between mb-3">
                          <div>
                            <span className="text-base font-extrabold text-slate-900 dark:text-white">
                              {book.currency}{book.price}
                            </span>
                            {book.originalPrice > book.price && (
                              <span className="text-[10px] text-slate-400 line-through ml-1">
                                {book.currency}{book.originalPrice}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {book.condition}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectBook(book);
                            }}
                            className="flex-1 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Details
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onContactSeller(book);
                            }}
                            className="flex-1 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1 shadow-xs transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Contact
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>

            ) : (

              /* List Layout */
              <div className="space-y-4">
                {processedBooks.map(({ book, score, reason }) => {
                  const isSaved = savedBookIds.includes(book.id);

                  return (
                    <div
                      key={book.id}
                      onClick={() => onSelectBook(book)}
                      className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col sm:flex-row items-center gap-4 group"
                    >
                      <img
                        src={book.imageUrl}
                        alt={book.title}
                        className="w-full sm:w-28 h-36 object-cover rounded-xl shrink-0 group-hover:scale-105 transition-transform"
                      />

                      <div className="flex-1 min-w-0 space-y-1.5 w-full">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                              {book.category} • {book.courseYear}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                              {score}% Match
                            </span>
                          </div>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleSave(book.id);
                            }}
                            className="text-slate-400 hover:text-rose-500 p-1"
                          >
                            <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
                          </button>
                        </div>

                        <h3 className="font-bold text-base text-slate-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                          {book.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {book.author}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                          {book.description}
                        </p>

                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {book.campus} ({book.seller.name})
                          </span>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-2 w-full sm:w-auto shrink-0 pt-3 sm:pt-0 sm:pl-4 sm:border-l border-slate-100 dark:border-slate-800">
                        <div className="text-left sm:text-right">
                          <span className="text-xl font-extrabold text-slate-900 dark:text-white block">
                            {book.currency}{book.price}
                          </span>
                          <span className="text-[10px] text-slate-500 block">
                            {book.condition}
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onContactSeller(book);
                            }}
                            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                          >
                            Contact Seller
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>

            )}

          </main>

        </div>

      </div>
    </div>
  );
};
