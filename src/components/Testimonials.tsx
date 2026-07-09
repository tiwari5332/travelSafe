import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/packages';

interface TestimonialsProps {
  darkMode: boolean;
}

export default function Testimonials({ darkMode }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background Accent */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-brand-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight font-display">
            Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-500 to-brand-accent-400">Thousands of Explorers</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400 font-light">
            Read stories of travelers who discovered spiritual awakening and unforgettable luxury packages with Travel Safe.
          </p>
        </div>

        {/* Carousel Slider Card */}
        <div className="relative">
          <div
            className={`rounded-3xl p-8 sm:p-12 md:p-16 flex flex-col md:flex-row gap-8 items-center ${
              darkMode ? 'card-premium-dark text-white' : 'card-premium-light text-slate-800'
            }`}
          >
            {/* Big quote icon decorator */}
            <div className="absolute top-8 right-12 text-brand-gold-500/10 pointer-events-none hidden sm:block">
              <Quote className="h-32 w-32 fill-current transform scale-y-[-1]" />
            </div>

            {/* Left Column: Avatar */}
            <div className="flex-shrink-0 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-gold-500 to-brand-accent-500 rounded-full blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <img
                src={TESTIMONIALS[activeIndex].avatar}
                alt={TESTIMONIALS[activeIndex].name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover relative z-10 border-4 border-white dark:border-brand-cardDark shadow-lg"
              />
            </div>

            {/* Right Column: Testimony text */}
            <div className="flex-1 text-center md:text-left relative z-10">
              {/* Stars */}
              <div className="flex justify-center md:justify-start space-x-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(TESTIMONIALS[activeIndex].rating)
                        ? 'text-brand-gold-500 fill-current'
                        : 'text-gray-300 dark:text-slate-700'
                    }`}
                  />
                ))}
              </div>

              {/* Comment text */}
              <blockquote className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-200 font-light italic leading-relaxed mb-6">
                "{TESTIMONIALS[activeIndex].comment}"
              </blockquote>

              {/* User details */}
              <div>
                <cite className="not-italic font-bold font-display text-gray-900 dark:text-white text-base block">
                  {TESTIMONIALS[activeIndex].name}
                </cite>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent-500 mt-1 block">
                  {TESTIMONIALS[activeIndex].location}
                </span>
              </div>
            </div>
          </div>

          {/* Floating Slider Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 sm:-left-6 md:-left-8 z-20">
            <button
              onClick={handlePrev}
              className={`p-3 rounded-full border shadow-lg hover:scale-105 active:scale-95 transition-all focus:outline-none ${
                darkMode
                  ? 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-gray-400 hover:text-white'
                  : 'bg-white hover:bg-gray-50 border-gray-100 text-gray-600'
              }`}
              aria-label="Previous review"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-6 md:-right-8 z-20">
            <button
              onClick={handleNext}
              className={`p-3 rounded-full border shadow-lg hover:scale-105 active:scale-95 transition-all focus:outline-none ${
                darkMode
                  ? 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-gray-400 hover:text-white'
                  : 'bg-white hover:bg-gray-50 border-gray-100 text-gray-600'
              }`}
              aria-label="Next review"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Carousel indicators dots */}
        <div className="flex items-center justify-center space-x-2.5 mt-8">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none ${
                activeIndex === index
                  ? 'w-8 bg-brand-gold-500 shadow-gold-glow'
                  : 'w-2.5 bg-gray-350 dark:bg-slate-800 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
