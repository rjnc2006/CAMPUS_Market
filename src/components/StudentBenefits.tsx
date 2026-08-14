import React from 'react';
import { 
  ShieldCheck, 
  Zap, 
  Leaf, 
  Coins, 
  MapPin, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const StudentBenefits: React.FC = () => {
  const benefits = [
    {
      icon: <Coins className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
      bg: 'bg-emerald-50 dark:bg-emerald-950/60',
      title: 'Save Up to 70% on Textbooks',
      description: 'Avoid bookstore markups by purchasing directly from seniors who took your exact courses last term.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      bg: 'bg-indigo-50 dark:bg-indigo-950/60',
      title: 'Smart AI Syllabus Matching',
      description: 'Our engine parses course codes, semester subjects, and topics to pinpoint the exact edition required.'
    },
    {
      icon: <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
      bg: 'bg-purple-50 dark:bg-purple-950/60',
      title: 'Zero Shipping, Same-Day Handoff',
      description: 'Meet safely at your campus library or cafeteria. Inspect the physical copy before completing the exchange.'
    },
    {
      icon: <Leaf className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
      bg: 'bg-teal-50 dark:bg-teal-950/60',
      title: 'Eco-Friendly Campus Circular Economy',
      description: 'Reusing academic textbooks prevents paper waste and reduces the carbon footprint of book production.'
    }
  ];

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full">
            Why Choose Campus Market
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-display mt-3">
            Built by College Students, for College Students
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2">
            The easiest and most transparent way to buy, sell, and circulate academic resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all space-y-4"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${b.bg}`}>
                {b.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">
                {b.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {b.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
