import { Compass, Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  return (
    <footer
      className={`relative z-10 pt-20 pb-8 transition-colors duration-300 border-t ${
        darkMode
          ? 'bg-[#060913] border-slate-900 text-gray-400'
          : 'bg-slate-900 border-slate-800 text-slate-400'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & Contact Info */}
          <div className="space-y-6">
            <a href="#home" className="flex items-center space-x-2 w-fit">
              <div className="bg-brand-gold-500 text-brand-dark p-2 rounded-xl shadow-gold-glow">
                <Compass className="h-6 w-6" />
              </div>
              <div>
                <span className="font-display font-extrabold text-xl tracking-tight text-white">
                  TRAVEL
                </span>
                <span className="text-xs block font-bold text-brand-gold-500 uppercase tracking-widest -mt-1">
                  Safe
                </span>
              </div>
            </a>
            
            <p className="text-sm font-light leading-relaxed text-gray-400">
              Prayagraj’s premier travel planners since 1994, crafting spiritual and luxury tour experiences around the globe.
            </p>

            <div className="space-y-3.5 text-sm font-light">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-brand-gold-500 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-gray-200 block">Prayagraj Head Office:</span>
                  12, Sardar Patel Marg, Civil Lines, Prayagraj, UP, 211001
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-brand-gold-500 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-gray-200 block">New Delhi Office:</span>
                  14 C Atma Ram House, 1 Tolstoy Marg, Connaught Place, New Delhi, 110001
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-brand-gold-500 mr-3 flex-shrink-0" />
                <a href="tel:+919838509666" className="hover:text-white transition-colors">
                  +91 98385 09666
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-brand-gold-500 mr-3 flex-shrink-0" />
                <a href="mailto:inquiry@travelsafe.co.in" className="hover:text-white transition-colors">
                  inquiry@travelsafe.co.in
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6 md:pl-8">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display border-l-2 border-brand-gold-500 pl-3">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm font-light">
              {['Home', 'Tours', 'Services', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-white transition-colors flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Tour Categories */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display border-l-2 border-brand-gold-500 pl-3">
              Tour Categories
            </h4>
            <ul className="space-y-3.5 text-sm font-light">
              {[
                { name: 'Spiritual Pilgrimages', href: '#tours' },
                { name: 'Buddhist Circuits', href: '#tours' },
                { name: 'Leisure Backwaters & Hills', href: '#tours' },
                { name: 'International Getaways', href: '#tours' },
                { name: 'Adventure Treks', href: '#tours' },
              ].map((category) => (
                <li key={category.name}>
                  <a
                    href={category.href}
                    className="hover:text-white transition-colors flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Accreditations */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display border-l-2 border-brand-gold-500 pl-3">
              Accreditations
            </h4>
            <p className="text-sm font-light leading-relaxed text-gray-400">
              Travel Safe is accredited by the world’s leading travel bodies, ensuring absolute security, pricing transparency, and reliability.
            </p>
            {/* Accreditation Badge Logos Layout */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-center shadow-inner">
                <div>
                  <span className="block font-black text-white text-sm font-display tracking-tight leading-none">IATA</span>
                  <span className="text-[8px] text-brand-gold-500 font-bold uppercase tracking-widest block mt-1">Accredited</span>
                </div>
              </div>
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-center shadow-inner">
                <div>
                  <span className="block font-black text-white text-sm font-display tracking-tight leading-none">TAAI</span>
                  <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest block mt-1">Member</span>
                </div>
              </div>
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-center shadow-inner">
                <div>
                  <span className="block font-black text-white text-sm font-display tracking-tight leading-none">TAFI</span>
                  <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest block mt-1">Member</span>
                </div>
              </div>
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-center shadow-inner">
                <div>
                  <span className="block font-black text-white text-sm font-display tracking-tight leading-none">IATO</span>
                  <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest block mt-1">Member</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-light">
          <p>© {new Date().getFullYear()} Travel Safe Pvt. Ltd. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#tours" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#tours" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#tours" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
