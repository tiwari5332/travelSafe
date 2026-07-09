import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Packages from './components/Packages';
import InquiryForm from './components/InquiryForm';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true; // Default to premium dark mode
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [budgetFilter, setBudgetFilter] = useState('');
  const [prefilledPackage, setPrefilledPackage] = useState('');

  // Handle HTML dark class toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleSearch = (query: string, category: string, budget: string) => {
    setSearchQuery(query);
    setCategoryFilter(category);
    setBudgetFilter(budget);
  };

  const handleBookClick = (packageName: string) => {
    setPrefilledPackage(packageName);
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireNow = () => {
    setPrefilledPackage('');
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? 'dark-premium-bg text-white' : 'light-premium-bg text-slate-900'}`}>
      {/* Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onInquireClick={handleInquireNow}
      />

      {/* Hero Banner with search/filters */}
      <Hero
        darkMode={darkMode}
        onSearch={handleSearch}
        onInquireClick={handleInquireNow}
      />

      {/* Accreditations bar (Trust Indicator logo row) */}
      <div className={`py-8 border-y transition-colors duration-300 ${darkMode ? 'bg-brand-cardDark/40 border-slate-900' : 'bg-white border-gray-150 shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-around gap-6 text-center opacity-70 dark:opacity-80">
            <div>
              <span className="font-display font-black text-2xl tracking-tighter block dark:text-white text-slate-800">IATA</span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-brand-gold-500 block">Accredited Agent</span>
            </div>
            <div className="h-8 w-px bg-gray-300 dark:bg-slate-800 hidden md:block" />
            <div>
              <span className="font-display font-black text-2xl tracking-tighter block dark:text-white text-slate-800">TAAI</span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-gray-500 dark:text-gray-400 block">Active Member</span>
            </div>
            <div className="h-8 w-px bg-gray-300 dark:bg-slate-800 hidden md:block" />
            <div>
              <span className="font-display font-black text-2xl tracking-tighter block dark:text-white text-slate-800">TAFI</span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-gray-500 dark:text-gray-400 block">Active Member</span>
            </div>
            <div className="h-8 w-px bg-gray-300 dark:bg-slate-800 hidden md:block" />
            <div>
              <span className="font-display font-black text-2xl tracking-tighter block dark:text-white text-slate-800">IATO</span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-gray-500 dark:text-gray-400 block">Active Member</span>
            </div>
          </div>
        </div>
      </div>

      {/* Travel Services */}
      <Services
        darkMode={darkMode}
        onServiceSelect={handleBookClick}
      />

      {/* Travel Packages Explorer with Modals */}
      <Packages
        darkMode={darkMode}
        searchQuery={searchQuery}
        categoryFilter={categoryFilter}
        budgetFilter={budgetFilter}
        onBookClick={handleBookClick}
      />

      {/* Testimonials */}
      <Testimonials
        darkMode={darkMode}
      />

      {/* Multi-step Interactive Inquiry/Booking Form */}
      <InquiryForm
        darkMode={darkMode}
        prefilledPackage={prefilledPackage}
      />

      {/* Footer */}
      <Footer
        darkMode={darkMode}
      />
    </div>
  );
}
