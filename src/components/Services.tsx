import { Plane, Hotel, Car, FileText, Ship, HeartPulse, ArrowRight } from 'lucide-react';
import { TRAVEL_SERVICES } from '../data/packages';
import type { TravelService } from '../types';

interface ServicesProps {
  darkMode: boolean;
  onServiceSelect: (serviceName: string) => void;
}

export default function Services({ darkMode, onServiceSelect }: ServicesProps) {
  // Map string icon names to Lucide components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Plane':
        return <Plane className="h-8 w-8 text-brand-gold-500" />;
      case 'Hotel':
        return <Hotel className="h-8 w-8 text-brand-gold-500" />;
      case 'Car':
        return <Car className="h-8 w-8 text-brand-gold-500" />;
      case 'FileText':
        return <FileText className="h-8 w-8 text-brand-gold-500" />;
      case 'Ship':
        return <Ship className="h-8 w-8 text-brand-gold-500" />;
      case 'HeartPulse':
        return <HeartPulse className="h-8 w-8 text-red-500 animate-pulse" />;
      default:
        return <Plane className="h-8 w-8 text-brand-gold-500" />;
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-accent-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight font-display">
            Our Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-500 to-brand-accent-400">Travel Solutions</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400 font-light">
            From booking instant domestic flights to arranging specialized emergency air evacuations, Travel Safe handles all your journey logistics under one roof.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRAVEL_SERVICES.map((service: TravelService) => (
            <div
              key={service.id}
              className={`rounded-3xl p-8 group flex flex-col justify-between ${
                darkMode ? 'card-premium-dark text-white' : 'card-premium-light text-slate-800'
              }`}
            >
              <div>
                {/* Icon Circle */}
                <div className="bg-gray-100 dark:bg-brand-dark/50 p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                  {getIcon(service.iconName)}
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold font-display mb-3 text-gray-900 dark:text-white group-hover:text-brand-gold-500 transition-colors">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6 font-light">
                  {service.description}
                </p>

                {/* Feature Bullet Points */}
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-xs font-medium text-gray-500 dark:text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Action Button */}
              <button
                onClick={() => onServiceSelect(service.title)}
                className={`flex items-center justify-between w-full px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  darkMode
                    ? 'bg-brand-dark hover:bg-brand-gold-500 hover:text-brand-dark text-brand-gold-500 border border-slate-800'
                    : 'bg-brand-accent-50/50 hover:bg-brand-accent-500 hover:text-white text-brand-accent-600 border border-brand-accent-100'
                }`}
              >
                <span>Book / Inquire</span>
                <ArrowRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
