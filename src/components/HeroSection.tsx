import React from 'react';
import { 
  Search, 
  BookOpen, 
  Tag, 
  Sparkles, 
  Users, 
  RefreshCw, 
  Star, 
  BrainCircuit, 
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { POPULAR_SEARCH_TAGS } from '../data/mockData';

interface HeroSectionProps {
  onSearch: (query: string) => void;
  onOpenSellModal: () => void;
  onExploreMarketplace: () => void;
  onSelectPopularTag: (tag: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSearch,
  onOpenSellModal,
  onExploreMarketplace,
  onSelectPopularTag
}) => {
  const [heroSearchInput, setHeroSearchInput] = React.useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearchInput.trim()) {
      onSearch(heroSearchInput.trim());
    } else {
      onExploreMarketplace();
    }
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-16 bg-gradient-to-b from-blue-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-400/10 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Content & Search */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Smart Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
              <span>The Smart Way to Buy &amp; Sell Textbooks</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display leading-[1.12]">
              Find the <span className="text-indigo-600 dark:text-indigo-400">Books</span> You Need.{' '}
              <br className="hidden sm:block" />
              Sell the <span className="text-purple-600 dark:text-purple-400">Books</span> You Don&apos;t.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Campus Market connects students with affordable textbooks and study materials through smart AI-powered matching.
            </p>

            {/* Hero Search Bar */}
            <form onSubmit={handleSearchSubmit} className="pt-2">
              <div className="relative flex items-center max-w-xl bg-white dark:bg-slate-800 rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-none border border-slate-200/90 dark:border-slate-700 p-1.5 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all">
                <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <input
                  id="hero-search-input"
                  type="text"
                  value={heroSearchInput}
                  onChange={(e) => setHeroSearchInput(e.target.value)}
                  placeholder="Search textbooks, subjects, authors..."
                  className="w-full px-3 py-2 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 bg-transparent focus:outline-none"
                />
                <button
                  id="hero-search-submit-btn"
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-500/20 transition-all cursor-pointer"
                >
                  <Search className="w-4 h-4 hidden sm:inline-block" />
                  Search
                </button>
              </div>
            </form>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                id="hero-find-book-cta"
                onClick={onExploreMarketplace}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-semibold flex items-center gap-2 shadow-md shadow-indigo-600/25 transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Find a Book
              </button>

              <button
                id="hero-sell-book-cta"
                onClick={onOpenSellModal}
                className="px-6 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-sm font-semibold flex items-center gap-2 shadow-xs transition-all active:scale-95 cursor-pointer"
              >
                <Tag className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                Sell a Book
              </button>
            </div>

            {/* Key Statistics Strip */}
            <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-display">
                    1,200+
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Books Listed
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-display">
                    850+
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Students
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-display">
                    500+
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Successful Exchanges
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Star className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-display">
                    4.8/5
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Average Rating
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Hero Visual & Floating Widgets (Matching Screenshot) */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            <div className="relative w-full max-w-md">
              
              {/* Main Photo Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800"
                  alt="College students reading Data Structures textbook together"
                  className="w-full h-84 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-5">
                  <div className="text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                      On-Campus Verified
                    </span>
                    <h3 className="text-sm font-bold text-white leading-tight">
                      Data Structures and Algorithms in C++
                    </h3>
                  </div>
                </div>
              </div>

              {/* Floating Widget 1: AI Match Score (Top-Right) */}
              <div className="absolute -top-4 -right-3 sm:-right-6 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 p-3.5 w-44 z-20 animate-pulse-subtle">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  <span>AI Match Score</span>
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                </div>
                <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-display mt-0.5">
                  92%
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden mt-1.5">
                  <div className="bg-emerald-500 h-full rounded-full w-[92%] transition-all duration-1000" />
                </div>
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 mt-1 block">
                  Great Match!
                </span>
              </div>

              {/* Floating Widget 2: AI Powered Matching Explanation (Bottom-Left) */}
              <div className="absolute -bottom-6 -left-3 sm:-left-6 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 p-3.5 max-w-[240px] z-20">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                    <BrainCircuit className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      AI Powered Matching
                    </h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                      We use keywords, subjects, course info and more to find your perfect match.
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Widget 3: Popular Search Tags (Right Side) */}
              <div className="hidden sm:block absolute top-1/2 -right-8 -translate-y-1/2 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 p-3.5 w-48 z-20">
                <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1 mb-2">
                  <TrendingUp className="w-3.5 h-3.5 text-indigo-500" />
                  Popular Searches
                </div>
                <div className="flex flex-col gap-1.5">
                  {POPULAR_SEARCH_TAGS.slice(0, 5).map((tag, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSelectPopularTag(tag)}
                      className="text-left text-[11px] px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-700/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate">{tag}</span>
                      <ArrowRight className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
