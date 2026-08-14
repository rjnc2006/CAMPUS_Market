import React from 'react';
import { Search, Sparkles, MessageCircle, DollarSign, Leaf, Users2, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onGetStarted: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onGetStarted }) => {
  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full">
            Simple 3-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display mt-3">
            How Campus Market Works
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
            No shipping fees, no waiting weeks for delivery. Exchange directly with peers on your campus.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Step 1 */}
          <div className="relative bg-slate-50/70 dark:bg-slate-800/60 rounded-3xl p-8 border border-slate-200/70 dark:border-slate-700/60 hover:shadow-lg transition-all text-center flex flex-col items-center group">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/30 mb-6 group-hover:scale-110 transition-transform">
              <Search className="w-7 h-7" />
            </div>
            <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs flex items-center justify-center mb-3">
              1
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
              Search
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Tell us what textbook or study material you need by course, author, or subject keyword.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative bg-slate-50/70 dark:bg-slate-800/60 rounded-3xl p-8 border border-slate-200/70 dark:border-slate-700/60 hover:shadow-lg transition-all text-center flex flex-col items-center group">
            <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30 mb-6 group-hover:scale-110 transition-transform">
              <Sparkles className="w-7 h-7" />
            </div>
            <div className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-extrabold text-xs flex items-center justify-center mb-3">
              2
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
              Get Matched
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Our AI analyzes syllabus requirements and finds the most relevant, affordable books from student sellers.
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative bg-slate-50/70 dark:bg-slate-800/60 rounded-3xl p-8 border border-slate-200/70 dark:border-slate-700/60 hover:shadow-lg transition-all text-center flex flex-col items-center group">
            <div className="w-16 h-16 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/30 mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-7 h-7" />
            </div>
            <div className="w-7 h-7 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-extrabold text-xs flex items-center justify-center mb-3">
              3
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
              Connect &amp; Exchange
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Contact the student seller, negotiate offers in chat, and arrange a safe hand-off right on campus.
            </p>
          </div>

        </div>

        {/* Benefits Banner (Matching Mockup Footer Strip) */}
        <div className="mt-14 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            
            <div>
              <h3 className="text-lg sm:text-xl font-bold font-display">
                Join thousands of students who are already saving money and helping the environment.
              </h3>
              
              <div className="flex flex-wrap items-center gap-6 mt-4">
                <div className="flex items-center gap-2 text-indigo-100 text-xs sm:text-sm">
                  <div className="w-7 h-7 rounded-full bg-indigo-700/60 flex items-center justify-center text-amber-300">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold block text-white">Save Money</span>
                    <span className="text-[11px] text-indigo-200">Affordable student prices</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-indigo-100 text-xs sm:text-sm">
                  <div className="w-7 h-7 rounded-full bg-indigo-700/60 flex items-center justify-center text-emerald-300">
                    <Leaf className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold block text-white">Sustainable</span>
                    <span className="text-[11px] text-indigo-200">Reduce. Reuse. Repeat.</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-indigo-100 text-xs sm:text-sm">
                  <div className="w-7 h-7 rounded-full bg-indigo-700/60 flex items-center justify-center text-sky-300">
                    <Users2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold block text-white">Community</span>
                    <span className="text-[11px] text-indigo-200">Built by students, for students</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={onGetStarted}
              className="shrink-0 px-6 py-3 rounded-2xl bg-white text-indigo-900 hover:bg-indigo-50 font-bold text-sm flex items-center gap-2 shadow-lg hover:shadow-xl transition-all active:scale-95 cursor-pointer"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};
