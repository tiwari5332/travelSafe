import React, { useState } from 'react';
import { Search, MapPin, Calendar, Compass, Sparkles } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
  onSearch: (searchQuery: string, category: string, budget: string) => void;
  onInquireClick: () => void;
}

export default function Hero({ darkMode, onSearch, onInquireClick }: HeroProps) {
  const [searchVal, setSearchVal] = useState('');
  const [categoryVal, setCategoryVal] = useState('');
  const [budgetVal, setBudgetVal] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchVal, categoryVal, budgetVal);
    // Scroll smoothly to packages section
    const target = document.getElementById('tours');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1598977123418-45f04b01d4ec?auto=format&fit=crop&q=80&w=1920"
          alt="Varanasi Ganga Aarti"
          className="w-full h-full object-cover scale-105 animate-pulse-slow"
          style={{ animationDuration: '20s' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/75 to-transparent dark:from-brand-dark/95 dark:via-brand-dark/80 dark:to-brand-dark/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/30" />
      </div>

      {/* Floating Accent Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-accent-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full flex flex-col items-center">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-effect-dark border border-brand-gold-500/30 text-brand-gold-500 mb-8 animate-float">
          <Sparkles className="h-4 w-4 text-brand-gold-500" />
          <span className="text-xs font-semibold uppercase tracking-wider font-display">
            IATA Accredited Travel Managers
          </span>
        </div>

        {/* Headline */}
        <div className="text-center max-w-4xl mb-8">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight drop-shadow-lg">
            Journeys that <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-400 via-brand-gold-500 to-brand-accent-300">Awaken the Soul</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Experience spiritual pilgrimage tours, tranquil Buddhist circuits, and bespoke leisure escapes with Prayagraj’s premier travel experts.
          </p>
        </div>

        {/* Quick CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a
            href="#tours"
            className="px-8 py-3.5 rounded-xl font-bold bg-brand-gold-500 text-brand-dark hover:bg-brand-gold-600 active:scale-95 transition-all shadow-gold-glow animate-glow-gold text-center"
          >
            Explore Tour Packages
          </a>
          <button
            onClick={onInquireClick}
            className="px-8 py-3.5 rounded-xl font-bold bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-white/30 active:scale-95 transition-all text-center"
          >
            Plan Custom Trip
          </button>
        </div>

        {/* Interactive Search Bar (Glassmorphism Widget) */}
        <form
          onSubmit={handleSearchSubmit}
          className={`w-full max-w-5xl rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between ${
            darkMode
              ? 'glass-effect-dark shadow-glass-dark'
              : 'glass-effect-light shadow-glass-light border-white/40'
          }`}
        >
          {/* Input 1: Destination Search */}
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-brand-gold-500 mb-2 flex items-center">
              <MapPin className="h-3.5 w-3.5 mr-1 text-brand-gold-500" /> Destination
            </label>
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="e.g. Varanasi, Bali, Kerala..."
              className="w-full bg-transparent border-0 border-b border-gray-300 dark:border-slate-700 py-2 focus:ring-0 focus:border-brand-gold-500 text-gray-800 dark:text-white placeholder-gray-400 font-medium transition-colors focus:outline-none"
            />
          </div>

          <div className="h-px md:h-12 w-full md:w-px bg-gray-200 dark:bg-slate-800" />

          {/* Select 2: Category Filter */}
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-brand-gold-500 mb-2 flex items-center">
              <Compass className="h-3.5 w-3.5 mr-1 text-brand-gold-500" /> Category
            </label>
            <select
              value={categoryVal}
              onChange={(e) => setCategoryVal(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-gray-300 dark:border-slate-700 py-2 focus:ring-0 focus:border-brand-gold-500 text-gray-800 dark:text-white font-medium cursor-pointer transition-colors focus:outline-none"
            >
              <option value="" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">All Categories</option>
              <option value="spiritual" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Spiritual Pilgrimages</option>
              <option value="buddhist" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Buddhist Circuits</option>
              <option value="leisure" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Leisure Holidays</option>
              <option value="international" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">International Gateways</option>
              <option value="adventure" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Adventure Treks</option>
            </select>
          </div>

          <div className="h-px md:h-12 w-full md:w-px bg-gray-200 dark:bg-slate-800" />

          {/* Select 3: Budget Filter */}
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-brand-gold-500 mb-2 flex items-center">
              <Calendar className="h-3.5 w-3.5 mr-1 text-brand-gold-500" /> Budget Range
            </label>
            <select
              value={budgetVal}
              onChange={(e) => setBudgetVal(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-gray-300 dark:border-slate-700 py-2 focus:ring-0 focus:border-brand-gold-500 text-gray-800 dark:text-white font-medium cursor-pointer transition-colors focus:outline-none"
            >
              <option value="" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Any Budget</option>
              <option value="low" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Under ₹15,000</option>
              <option value="mid" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">₹15,000 - ₹30,000</option>
              <option value="high" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Above ₹30,000</option>
            </select>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="mt-4 md:mt-0 px-8 py-4 rounded-2xl bg-brand-accent-500 hover:bg-brand-accent-600 text-white font-bold transition-all duration-200 flex items-center justify-center space-x-2 shadow-teal-glow animate-glow-teal active:scale-95"
          >
            <Search className="h-5 w-5" />
            <span>Search</span>
          </button>
        </form>
      </div>
    </div>
  );
}
