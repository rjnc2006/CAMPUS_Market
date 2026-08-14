import React from 'react';
import { 
  Code, 
  Cpu, 
  Database, 
  Zap, 
  Cog, 
  Building, 
  DivideSquare, 
  Atom, 
  FlaskConical, 
  Briefcase,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { CATEGORIES_DATA } from '../data/mockData';
import { BookCategory } from '../types';

interface CategoriesSectionProps {
  onSelectCategory: (category: BookCategory) => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Code: <Code className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
  Database: <Database className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Cog: <Cog className="w-6 h-6" />,
  Building: <Building className="w-6 h-6" />,
  DivideSquare: <DivideSquare className="w-6 h-6" />,
  Atom: <Atom className="w-6 h-6" />,
  FlaskConical: <FlaskConical className="w-6 h-6" />,
  Briefcase: <Briefcase className="w-6 h-6" />
};

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ onSelectCategory }) => {
  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full">
              Explore by Department
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white font-display mt-2">
              Popular Categories
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Find syllabus-aligned textbooks organized by engineering &amp; academic disciplines
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES_DATA.map((cat) => (
            <div
              key={cat.id}
              id={`category-card-${cat.id.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => onSelectCategory(cat.id)}
              className="p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-700/60 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.bgLight} group-hover:scale-110 transition-transform shadow-xs`}>
                  {ICON_MAP[cat.iconName] || <BookOpen className="w-6 h-6" />}
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                <span>{cat.count} listings</span>
                <ArrowRight className="w-3.5 h-3.5 -translate-x-1 group-hover:translate-x-0 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
