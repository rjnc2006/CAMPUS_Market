import React, { useState } from 'react';
import { BookOpen, Sparkles, Heart, Shield, Mail, ArrowRight, Github, Twitter, Instagram } from 'lucide-react';
import { BookCategory } from '../types';

interface FooterProps {
  onNavigate: (tab: 'home' | 'marketplace' | 'sell' | 'aimatch' | 'dashboard') => void;
  onSelectCategory: (category: BookCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCategory }) => {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white font-display">
                Campus Market
              </span>
            </div>
            
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Your Campus. Your Books. Your Marketplace. The smart peer-to-peer textbook marketplace powered by AI matching to connect college students with affordable academic resources.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="text-xs font-bold text-white block mb-2">
                Get notified when seniors list new books:
              </span>
              {subscribed ? (
                <p className="text-xs text-emerald-400 font-semibold">
                  ✓ Thanks! You&apos;re subscribed to campus book drops.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex max-w-sm gap-2">
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your college email..."
                    required
                    className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Platform
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('marketplace')} className="hover:text-white transition-colors">
                  Textbook Marketplace
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('aimatch')} className="hover:text-white transition-colors flex items-center gap-1">
                  AI Match Studio
                  <span className="px-1.5 py-0.5 rounded-full bg-indigo-900/80 text-indigo-300 text-[9px] font-bold">
                    AI
                  </span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('sell')} className="hover:text-white transition-colors">
                  Sell a Textbook
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">
                  Student Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Departments
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onSelectCategory('Computer Science')} className="hover:text-white transition-colors">
                  Computer Science
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Artificial Intelligence')} className="hover:text-white transition-colors">
                  Artificial Intelligence
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Data Science')} className="hover:text-white transition-colors">
                  Data Science
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Electronics')} className="hover:text-white transition-colors">
                  Electronics (ECE)
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Mathematics')} className="hover:text-white transition-colors">
                  Engineering Maths
                </button>
              </li>
            </ul>
          </div>

          {/* Campuses & Safety */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Safety &amp; Campuses
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-1 text-slate-400">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>On-Campus Safety Tips</span>
              </li>
              <li>NIET Greater Noida</li>
              <li>IIT Delhi</li>
              <li>BITS Pilani</li>
              <li>VIT &amp; Delhi University</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Campus Market Inc. Built for college students everywhere.
          </div>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Honor Code</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
