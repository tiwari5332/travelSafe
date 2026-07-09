import { useState, useEffect } from 'react';
import { Compass, Sun, Moon, Menu, X, PhoneCall } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  onInquireClick: () => void;
}

export default function Navbar({ darkMode, setDarkMode, onInquireClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Tours', href: '#tours' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        darkMode
          ? 'glass-navbar-dark shadow-glass-dark'
          : 'glass-navbar-light shadow-glass-light'
      } ${isScrolled ? 'py-3' : 'py-4.5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2 group">
            <div className="bg-brand-gold-500 text-brand-dark p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-gold-glow">
              <Compass className="h-6 w-6" />
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-brand-dark dark:text-white transition-colors duration-300">
                TRAVEL
              </span>
              <span className="text-xs block font-bold text-brand-gold-600 dark:text-brand-gold-500 uppercase tracking-widest -mt-1">
                Safe
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-semibold text-sm text-slate-800 dark:text-gray-200 hover:text-brand-gold-600 dark:hover:text-brand-gold-500 transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-gold-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Contact Phone */}
            <a
              href="tel:+919838509666"
              className="flex items-center text-xs font-bold text-slate-700 dark:text-gray-300 hover:text-brand-gold-600 dark:hover:text-brand-gold-500 transition-colors"
            >
              <PhoneCall className="h-4 w-4 mr-1 text-brand-gold-500" />
              +91 98385 09666
            </a>

            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 border active:scale-95 cursor-pointer ${
                darkMode
                  ? 'bg-white/5 hover:bg-white/10 text-gray-200 border-white/10 shadow-glass-dark'
                  : 'bg-brand-gold-50/50 hover:bg-brand-gold-100/50 text-brand-gold-800 border-brand-gold-500/20 shadow-sm'
              }`}
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <>
                  <Sun className="h-4 w-4 text-brand-gold-500 fill-current" />
                  <span>Light Theme</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-brand-accent-600 fill-current" />
                  <span>Dark Theme</span>
                </>
              )}
            </button>

            {/* Inquire CTA */}
            <button
              onClick={onInquireClick}
              className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-brand-gold-500 text-brand-dark hover:bg-brand-gold-600 active:scale-95 transition-all duration-200 shadow-gold-glow animate-glow-gold"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile menu toggle & theme toggle */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-gray-100 dark:bg-brand-cardDark text-gray-800 dark:text-gray-200 active:scale-95 cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <>
                  <Sun className="h-4 w-4 text-brand-gold-500 fill-current" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-brand-accent-600 fill-current" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-gray-100 dark:bg-brand-cardDark text-gray-800 dark:text-gray-200 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-x-4 top-20 rounded-2xl p-6 transition-all duration-300 ${
          isOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        } ${
          darkMode
            ? 'bg-brand-dark/95 border border-white/10 shadow-glass-dark text-white'
            : 'bg-white/95 border border-black/10 shadow-glass-light text-slate-900'
        }`}
      >
        <div className="flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-medium text-base hover:text-brand-gold-500 transition-colors py-2 border-b border-gray-100 dark:border-slate-800"
            >
              {link.name}
            </a>
          ))}

          <a
            href="tel:+919838509666"
            className="flex items-center text-sm font-semibold text-brand-gold-600 dark:text-brand-gold-500 py-2"
          >
            <PhoneCall className="h-5 w-5 mr-2" />
            Call: +91 98385 09666
          </a>

          <button
            onClick={() => {
              setIsOpen(false);
              onInquireClick();
            }}
            className="w-full py-3 rounded-xl font-bold text-center bg-brand-gold-500 text-brand-dark hover:bg-brand-gold-600 transition-all duration-200"
          >
            Book Consultation
          </button>
        </div>
      </div>
    </nav>
  );
}
