import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { OpenEnquiry } from '../lib/enquiry';
import Brand from './Brand';

const LINKS = [
  { href: '#haridwar', label: 'Haridwar 2027' },
  { href: '#destinations', label: 'Kumbh tours' },
  { href: '#services', label: 'Services' },
  { href: '#guide', label: 'Pilgrim guide' },
  { href: '#gallery', label: 'Gallery' },
];

export default function Navbar({ onEnquire }: { onEnquire: OpenEnquiry }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white shadow-[0_1px_0_#2a0f0a1f]">
      <nav className="wrap flex min-h-18 items-center justify-between gap-4" aria-label="Main">
        <Brand />
        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="py-2 hover:text-sindoor">
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => onEnquire()}
            className="btn bg-sindoor text-white hover:bg-sindoor-deep"
          >
            Contact us
          </button>
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-12 place-items-center lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="wrap flex flex-col pb-5 lg:hidden">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-3 text-lg">
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onEnquire();
            }}
            className="btn mt-2 bg-sindoor text-white"
          >
            Contact us
          </button>
        </div>
      )}
    </header>
  );
}
