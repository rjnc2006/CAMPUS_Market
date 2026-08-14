import React, { useState, useEffect, useMemo } from 'react';
import { 
  Sparkles, 
  Search, 
  BrainCircuit, 
  CheckCircle2, 
  SlidersHorizontal, 
  ArrowRight, 
  BookOpen, 
  Heart,
  TrendingUp,
  Flame,
  Info,
  MapPin
} from 'lucide-react';
import { BookListing } from '../types';
import { extractKeywordsFromQuery, calculateAIMatch } from '../utils/aiEngine';

interface AIMatchStudioProps {
  books: BookListing[];
  initialQuery?: string;
  savedBookIds: string[];
  onToggleSave: (bookId: string) => void;
  onSelectBook: (book: BookListing) => void;
  onContactSeller: (book: BookListing) => void;
}

const SAMPLE_QUERIES = [
  'Data Structures book for 2nd year CSE',
  'Need an affordable Python programming book for CSE',
  'Operating System concepts for semester 4 under 450',
  'Higher Engineering Mathematics BS Grewal 1st year',
  'Artificial Intelligence Modern Approach 3rd year'
];

export const AIMatchStudio: React.FC<AIMatchStudioProps> = ({
  books,
  initialQuery = '',
  savedBookIds,
  onToggleSave,
  onSelectBook,
  onContactSeller
}) => {
  const [query, setQuery] = useState(initialQuery || 'Data Structures book for 2nd year CSE');
  const [selectedCampus, setSelectedCampus] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  const parsedKeywords = useMemo(() => {
    return extractKeywordsFromQuery(query);
  }, [query]);

  const matchResults = useMemo(() => {
    let filtered = books;
    if (selectedCampus !== 'All') {
      filtered = filtered.filter(b => b.campus === selectedCampus);
    }
    if (selectedYear !== 'All') {
      filtered = filtered.filter(b => b.courseYear === selectedYear);
    }

    const calculated = filtered.map(book => calculateAIMatch(query, book));
    return calculated.sort((a, b) => b.score - a.score);
  }, [books, query, selectedCampus, selectedYear]);

  return (
    <div className="py-10 bg-slate-50/50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Studio Header Banner */}
        <div className="relative rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-950 text-white p-8 sm:p-10 shadow-2xl overflow-hidden">
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-indigo-200 mb-4">
              <BrainCircuit className="w-3.5 h-3.5 text-indigo-300" />
              <span>Smart Semantic Discovery Engine</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display text-white">
              AI-Powered Textbook Matching
            </h1>

            <p className="text-sm sm:text-base text-indigo-100/90 mt-3 leading-relaxed">
              Describe your syllabus needs naturally. Our semantic matching engine extracts course keywords, semester levels, condition requirements, and campus proximity to rank listings with high precision.
            </p>
          </div>

          {/* Interactive Input Form */}
          <div className="relative z-10 mt-8">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-2 sm:p-3 shadow-xl border border-white/20 flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1 flex items-center">
                <Sparkles className="w-5 h-5 text-indigo-500 ml-3 shrink-0" />
                <input
                  id="ai-studio-query-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Need an affordable Python programming book for 2nd year CSE..."
                  className="w-full px-3 py-2.5 text-sm sm:text-base text-slate-800 dark:text-slate-100 placeholder:text-slate-400 bg-transparent focus:outline-none"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="p-1.5 text-slate-400 hover:text-slate-600 text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  id="ai-studio-search-btn"
                  onClick={() => {}}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  Analyze &amp; Match
                </button>
              </div>
            </div>

            {/* Quick Sample Query Chips */}
            <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 text-xs">
              <span className="text-indigo-200 font-semibold shrink-0">Try prompt:</span>
              {SAMPLE_QUERIES.map((sq, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuery(sq)}
                  className={`shrink-0 px-3 py-1 rounded-full border transition-all cursor-pointer ${
                    query === sq
                      ? 'bg-white text-indigo-900 border-white font-bold'
                      : 'bg-white/10 hover:bg-white/20 text-indigo-100 border-white/20'
                  }`}
                >
                  &ldquo;{sq}&rdquo;
                </button>
              ))}
            </div>

          </div>

        </div>

        {/* Live Semantic Keyword Extraction Breakdown Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                  Live AI Keyword Extraction &amp; Criteria
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Here is how the neural model deconstructs your natural language query in real time:
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Found {matchResults.length} Matched Listings
              </span>
            </div>
          </div>

          {/* Extracted Keyword Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Identified Keywords ({parsedKeywords.keywords.length})
              </span>
              <div className="flex flex-wrap gap-2">
                {parsedKeywords.keywords.length === 0 ? (
                  <span className="text-xs text-slate-400 italic">No specific keyword tokens extracted yet</span>
                ) : (
                  parsedKeywords.keywords.map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold flex items-center gap-1.5 animate-in zoom-in-90"
                    >
                      <Sparkles className="w-3 h-3 text-indigo-500" />
                      {kw}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Academic Metadata
              </span>
              <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-slate-500 dark:text-slate-400">Target Year:</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    {parsedKeywords.detectedYear || 'Any Year'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-slate-500 dark:text-slate-400">Budget Target:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {parsedKeywords.maxBudget ? `Under ₹${parsedKeywords.maxBudget}` : (parsedKeywords.isAffordableIntent ? 'Affordable Tier' : 'Open')}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Matching Algorithm Weights
              </span>
              <div className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                <div className="flex justify-between">
                  <span>Keyword &amp; Title Similarity</span>
                  <span className="font-semibold text-indigo-600">40%</span>
                </div>
                <div className="flex justify-between">
                  <span>Course / Syllabus Relevance</span>
                  <span className="font-semibold text-indigo-600">30%</span>
                </div>
                <div className="flex justify-between">
                  <span>Price / Affordability Fit</span>
                  <span className="font-semibold text-indigo-600">20%</span>
                </div>
                <div className="flex justify-between">
                  <span>Campus Proximity</span>
                  <span className="font-semibold text-indigo-600">10%</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Matched Listings Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
              <Flame className="w-6 h-6 text-amber-500" />
              Ranked AI Recommendations ({matchResults.length})
            </h2>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <select
                id="ai-match-year-filter"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="Filter by academic year"
                className="px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none"
              >
                <option value="All">All Years</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>

              <select
                id="ai-match-campus-filter"
                value={selectedCampus}
                onChange={(e) => setSelectedCampus(e.target.value)}
                aria-label="Filter by university campus"
                className="px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none"
              >
                <option value="All">All Campuses</option>
                <option value="NIET">NIET</option>
                <option value="IIT Delhi">IIT Delhi</option>
                <option value="BITS Pilani">BITS Pilani</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchResults.map(({ book, score, reason, matchedKeywords }) => {
              const isSaved = savedBookIds.includes(book.id);

              return (
                <div
                  key={book.id}
                  id={`ai-match-card-${book.id}`}
                  onClick={() => onSelectBook(book)}
                  className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    
                    {/* Top: Score Badge & Save Button */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`px-3 py-1 rounded-xl font-extrabold text-xs flex items-center gap-1.5 ${
                          score >= 90
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                            : score >= 75
                            ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20'
                            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                        }`}>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span className="text-sm">{score}%</span> Match
                        </div>
                        {score >= 90 && (
                          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                            Excellent Fit
                          </span>
                        )}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSave(book.id);
                        }}
                        className={`p-2 rounded-full border transition-all ${
                          isSaved
                            ? 'bg-rose-500 text-white border-rose-500'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700 hover:text-rose-500'
                        }`}
                        aria-label="Save listing"
                      >
                        <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
                      </button>
                    </div>

                    {/* Book Details Row */}
                    <div className="flex gap-4">
                      <img
                        src={book.imageUrl}
                        alt={book.title}
                        className="w-20 h-28 object-cover rounded-xl shadow-xs shrink-0 group-hover:scale-105 transition-transform"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-base text-slate-900 dark:text-white line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {book.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {book.author}
                        </p>
                        
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                            {book.currency}{book.price}
                          </span>
                          <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                            {book.condition}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* AI Explanation Pill */}
                    <div className="p-3 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60">
                      <div className="flex items-start gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                        <p className="text-xs text-indigo-900 dark:text-indigo-200 font-medium leading-tight">
                          {reason}
                        </p>
                      </div>
                    </div>

                    {/* Keyword Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {book.tags.slice(0, 4).map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Bottom Seller & Action */}
                  <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={book.seller.avatar}
                        alt={book.seller.name}
                        className="w-7 h-7 rounded-full object-cover"
                      />
                      <div className="text-[11px]">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                          {book.seller.name}
                        </span>
                        <span className="text-slate-400 flex items-center gap-0.5">
                          <MapPin className="w-2.5 h-2.5" /> {book.campus}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onContactSeller(book);
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all cursor-pointer"
                    >
                      Contact Seller
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
};
