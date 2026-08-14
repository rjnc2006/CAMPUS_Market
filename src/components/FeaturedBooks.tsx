import React from 'react';
import { BookListing } from '../types';
import { Heart, ChevronRight, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';

interface FeaturedBooksProps {
  books: BookListing[];
  savedBookIds: string[];
  onToggleSave: (bookId: string) => void;
  onSelectBook: (book: BookListing) => void;
  onViewAll: () => void;
}

export const FeaturedBooks: React.FC<FeaturedBooksProps> = ({
  books,
  savedBookIds,
  onToggleSave,
  onSelectBook,
  onViewAll
}) => {
  const featuredList = books.slice(0, 4);

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-ping" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">
                Featured Books
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Top curated textbooks verified with high match rates on campus
            </p>
          </div>

          <button
            id="view-all-featured-btn"
            onClick={onViewAll}
            className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1 group cursor-pointer"
          >
            View all
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredList.map((book, index) => {
            const isSaved = savedBookIds.includes(book.id);
            const matchScore = book.matchScore || (92 - index * 3);

            return (
              <div
                key={book.id}
                id={`featured-book-card-${book.id}`}
                onClick={() => onSelectBook(book)}
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col group"
              >
                {/* Book Image & Badges */}
                <div className="relative h-52 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <img
                    src={book.imageUrl}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Save Heart Button */}
                  <button
                    id={`save-book-${book.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(book.id);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
                      isSaved
                        ? 'bg-rose-500 text-white'
                        : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-rose-500 hover:bg-white'
                    }`}
                    aria-label="Save book to wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
                  </button>

                  {/* Match Score Badge (Bottom-left of image) */}
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-emerald-500/90 backdrop-blur-md text-white text-[11px] font-bold flex items-center gap-1 shadow-xs">
                    <Sparkles className="w-3 h-3" />
                    {matchScore}% Match
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {book.author}
                    </p>
                  </div>

                  {/* Price & Condition */}
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-base font-extrabold text-slate-900 dark:text-white">
                        {book.currency}{book.price}
                      </span>
                      {book.originalPrice > book.price && (
                        <span className="text-[11px] text-slate-400 line-through ml-1.5">
                          {book.currency}{book.originalPrice}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {book.condition}
                    </span>
                  </div>

                  {/* Seller info */}
                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={book.seller.avatar}
                        alt={book.seller.name}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <div className="text-[11px]">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 block truncate max-w-[90px]">
                          {book.seller.name}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{book.campus}</span>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
