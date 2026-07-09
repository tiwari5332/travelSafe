import { useState, useEffect } from 'react';
import { Star, Clock, X, CheckCircle2, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { TRAVEL_PACKAGES } from '../data/packages';
import type { TravelPackage } from '../types';

interface PackagesProps {
  darkMode: boolean;
  searchQuery: string;
  categoryFilter: string;
  budgetFilter: string;
  onBookClick: (packageName: string) => void;
}

export default function Packages({
  darkMode,
  searchQuery,
  categoryFilter,
  budgetFilter,
  onBookClick,
}: PackagesProps) {
  // Local active tab override (for tabs inside this section)
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);
  const [openItineraryDay, setOpenItineraryDay] = useState<number | null>(1);
  const [modalTab, setModalTab] = useState<'itinerary' | 'details'>('itinerary');

  // Synchronize category filter from Hero search into local state
  useEffect(() => {
    if (categoryFilter) {
      setActiveCategory(categoryFilter);
    } else {
      setActiveCategory('all');
    }
  }, [categoryFilter]);

  // Categories list for local tabs
  const categories = [
    { id: 'all', name: 'All Tours' },
    { id: 'spiritual', name: 'Spiritual' },
    { id: 'buddhist', name: 'Buddhist Circuit' },
    { id: 'leisure', name: 'Leisure & Hills' },
    { id: 'international', name: 'International' },
    { id: 'adventure', name: 'Adventure' },
  ];

  // Filtering Logic
  const filteredPackages = TRAVEL_PACKAGES.filter((pkg) => {
    // 1. Text Search query filter
    const matchesSearch =
      searchQuery === '' ||
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      pkg.highlights.some(hl => hl.toLowerCase().includes(searchQuery.toLowerCase()));

    // 2. Category filter (local active tab takes priority)
    const matchesCategory =
      activeCategory === 'all' || pkg.category === activeCategory;

    // 3. Budget filter
    let matchesBudget = true;
    if (budgetFilter === 'low') {
      matchesBudget = pkg.price < 15000;
    } else if (budgetFilter === 'mid') {
      matchesBudget = pkg.price >= 15000 && pkg.price <= 30000;
    } else if (budgetFilter === 'high') {
      matchesBudget = pkg.price > 30000;
    }

    return matchesSearch && matchesCategory && matchesBudget;
  });

  const toggleDayItinerary = (day: number) => {
    setOpenItineraryDay(openItineraryDay === day ? null : day);
  };

  return (
    <section id="tours" className="py-24 bg-transparent relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight font-display">
            Explore Handcrafted <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-500 to-brand-accent-400">Tour Packages</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400 font-light">
            Whether looking for holy blessings at Kashi, following Buddhist pathways, or exploring overseas landmarks, select the perfect journey for you.
          </p>
        </div>

        {/* Local Category Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-brand-gold-500 text-brand-dark shadow-gold-glow font-bold'
                  : darkMode
                    ? 'bg-brand-cardDark text-gray-400 border border-slate-800 hover:text-white'
                    : 'bg-gray-100 text-gray-600 border border-transparent hover:bg-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dynamic Packages Grid */}
        {filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl overflow-hidden flex flex-col justify-between group shine-overlay ${
                  darkMode ? 'card-premium-dark text-white' : 'card-premium-light text-slate-800'
                }`}
              >
                {/* Package Image & Tag */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  
                  {/* Floating tags */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                    {pkg.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-brand-dark/80 text-brand-gold-400 border border-brand-gold-500/30 backdrop-blur-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute bottom-4 right-4 flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-xs text-brand-gold-400 border border-white/10 text-xs font-bold">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <span>{pkg.rating}</span>
                    <span className="text-[10px] text-gray-400 font-normal">({pkg.reviewsCount})</span>
                  </div>
                </div>

                {/* Package Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Duration */}
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 font-medium mb-2.5">
                      <Clock className="h-3.5 w-3.5 mr-1.5 text-brand-accent-500" />
                      {pkg.duration}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold font-display mb-3 text-gray-900 dark:text-white leading-snug group-hover:text-brand-gold-500 transition-colors">
                      {pkg.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-6 font-light leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Pricing and Booking Buttons */}
                  <div>
                    <div className="flex items-baseline justify-between mb-5">
                      <div>
                        <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium">Starting from</span>
                        <div className="flex items-baseline space-x-2">
                          <span className="text-2xl font-black text-brand-gold-600 dark:text-brand-gold-500 font-display">
                            ₹{pkg.price.toLocaleString('en-IN')}
                          </span>
                          {pkg.originalPrice && (
                            <span className="text-sm text-gray-400 dark:text-gray-500 line-through">
                              ₹{pkg.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-xs text-green-600 dark:text-green-400 font-bold bg-green-50 dark:bg-green-950/30 px-2 py-1 rounded-md">
                        Save {Math.round(((pkg.originalPrice! - pkg.price) / pkg.originalPrice!) * 100)}%
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => {
                          setSelectedPackage(pkg);
                          setModalTab('itinerary');
                        }}
                        className={`py-3 rounded-xl text-xs font-bold border transition-colors ${
                          darkMode
                            ? 'bg-transparent border-slate-800 text-gray-300 hover:bg-slate-800'
                            : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => onBookClick(pkg.title)}
                        className="py-3 rounded-xl text-xs font-bold bg-brand-accent-500 hover:bg-brand-accent-600 text-white shadow-teal-glow transition-all active:scale-95 text-center"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-gray-500 dark:text-gray-400">
              No packages match your search criteria. Please try resetting or adjusting filters.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                onBookClick(''); // clear parent filter
              }}
              className="mt-6 px-6 py-3 rounded-xl bg-brand-gold-500 text-brand-dark font-bold shadow-gold-glow hover:bg-brand-gold-600 transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Package Detail Modal Overlay */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedPackage(null)}
          />

          {/* Modal Content */}
          <div
            className={`relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh] z-10 border transition-all duration-300 ${
              darkMode
                ? 'bg-brand-cardDark border-slate-800 text-white shadow-glass-dark'
                : 'bg-white border-gray-200 text-slate-800 shadow-glass-light'
            }`}
          >
            {/* Left Side: Media and Summary (Mobile: top) */}
            <div className="w-full md:w-5/12 relative h-64 md:h-auto min-h-[250px] md:min-h-0 bg-slate-900">
              <img
                src={selectedPackage.image}
                alt={selectedPackage.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="px-3 py-1 rounded-lg text-[10px] font-bold bg-brand-gold-500 text-brand-dark uppercase tracking-wider mb-2.5 inline-block">
                  {selectedPackage.category} tour
                </span>
                <h3 className="text-2xl font-black font-display drop-shadow-md mb-2 leading-tight">
                  {selectedPackage.title}
                </h3>
                <div className="flex items-center space-x-4 text-xs font-semibold text-gray-300">
                  <div className="flex items-center"><Clock className="h-4 w-4 mr-1 text-brand-gold-500" />{selectedPackage.duration}</div>
                  <div className="flex items-center"><Star className="h-4 w-4 mr-1 text-brand-gold-500 fill-current" />{selectedPackage.rating}</div>
                </div>
              </div>

              {/* Close Button on Image for mobile */}
              <button
                onClick={() => setSelectedPackage(null)}
                className="md:hidden absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white border border-white/20 backdrop-blur-xs hover:bg-black/80"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Right Side: Tabbed info (Mobile: bottom) */}
            <div className="w-full md:w-7/12 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full">
              {/* Close Button for desktop */}
              <button
                onClick={() => setSelectedPackage(null)}
                className="hidden md:block absolute top-6 right-6 p-2 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-brand-dark dark:hover:bg-slate-800 text-gray-500 dark:text-gray-400 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div>
                {/* Modal Navigation Tabs */}
                <div className="flex border-b border-gray-200 dark:border-slate-800 mb-6">
                  <button
                    onClick={() => setModalTab('itinerary')}
                    className={`pb-3 pr-6 text-sm font-bold border-b-2 transition-all ${
                      modalTab === 'itinerary'
                        ? 'border-brand-gold-500 text-brand-gold-600 dark:text-brand-gold-400'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700'
                    }`}
                  >
                    Itinerary Details
                  </button>
                  <button
                    onClick={() => setModalTab('details')}
                    className={`pb-3 px-6 text-sm font-bold border-b-2 transition-all ${
                      modalTab === 'details'
                        ? 'border-brand-gold-500 text-brand-gold-600 dark:text-brand-gold-400'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700'
                    }`}
                  >
                    Inclusions / Info
                  </button>
                </div>

                {/* Tab content 1: Itinerary */}
                {modalTab === 'itinerary' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2">
                      Day-by-Day Journey
                    </h4>
                    {selectedPackage.itinerary.map((day) => (
                      <div
                        key={day.day}
                        className={`rounded-xl border transition-all ${
                          openItineraryDay === day.day
                            ? 'border-brand-gold-500/40 bg-brand-gold-500/5'
                            : 'border-gray-100 dark:border-slate-800'
                        }`}
                      >
                        <button
                          onClick={() => toggleDayItinerary(day.day)}
                          className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none"
                        >
                          <span className="font-bold text-sm text-gray-900 dark:text-white flex items-center">
                            <span className="bg-brand-gold-500 text-brand-dark px-2.5 py-0.5 rounded-lg text-xs font-extrabold mr-3">
                              Day {day.day}
                            </span>
                            {day.title}
                          </span>
                          {openItineraryDay === day.day ? (
                            <ChevronUp className="h-4 w-4 text-brand-gold-500" />
                          ) : (
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                        
                        {openItineraryDay === day.day && (
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-light leading-relaxed border-t border-gray-100 dark:border-slate-800/50 mt-1">
                            {day.description}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab content 2: Inclusions / Info */}
                {modalTab === 'details' && (
                  <div className="space-y-6">
                    {/* Highlights */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold-500 mb-2">
                        Tour Highlights
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                        {selectedPackage.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start text-gray-600 dark:text-gray-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold-500 mr-2.5 mt-2 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Inclusions / Exclusions */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-green-600 dark:text-green-400 flex items-center mb-3">
                          <CheckCircle2 className="h-4 w-4 mr-1.5" /> Inclusions
                        </h4>
                        <ul className="space-y-2 text-xs">
                          {selectedPackage.inclusions.map((item, i) => (
                            <li key={i} className="flex items-start text-gray-600 dark:text-gray-300 leading-normal">
                              <span className="text-green-500 mr-2 font-bold">•</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-red-500 flex items-center mb-3">
                          <XCircle className="h-4 w-4 mr-1.5" /> Exclusions
                        </h4>
                        <ul className="space-y-2 text-xs">
                          {selectedPackage.exclusions.map((item, i) => (
                            <li key={i} className="flex items-start text-gray-600 dark:text-gray-300 leading-normal">
                              <span className="text-red-400 mr-2 font-bold">•</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Pricing & CTA */}
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-between">
                <div>
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Total Tour Price</span>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-black text-brand-gold-500 font-display">
                      ₹{selectedPackage.price.toLocaleString('en-IN')}
                    </span>
                    {selectedPackage.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ₹{selectedPackage.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setSelectedPackage(null)}
                    className={`px-5 py-3 rounded-xl text-sm font-bold border transition-colors ${
                      darkMode
                        ? 'bg-transparent border-slate-850 hover:bg-slate-800 text-gray-300'
                        : 'bg-white border-gray-200 hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setSelectedPackage(null);
                      onBookClick(selectedPackage.title);
                    }}
                    className="px-8 py-3 rounded-xl text-sm font-bold bg-brand-accent-500 hover:bg-brand-accent-600 text-white shadow-teal-glow transition-all active:scale-95"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
