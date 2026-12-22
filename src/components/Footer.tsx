import { whatsAppDisplay, whatsAppUrl } from '../lib/enquiry';
import type { OpenEnquiry } from '../lib/enquiry';
import Brand from './Brand';

export default function Footer({ onEnquire }: { onEnquire: OpenEnquiry }) {
  const chatUrl = whatsAppUrl('Namaste, I have a question about your Kumbh tours.');
  return (
    <footer className="on-dark bg-ink pt-12 pb-44 text-white md:pb-28">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <Brand />
        <div className="flex flex-wrap items-center gap-x-8">
          {chatUrl && (
            <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center underline underline-offset-4">
              WhatsApp {whatsAppDisplay}
            </a>
          )}
          <button type="button" onClick={() => onEnquire()} className="min-h-11 underline underline-offset-4">
            Contact us
          </button>
        </div>
        <p className="text-base">© {new Date().getFullYear()} Gyan Kumbh Tourism &amp; Hospitality</p>
      </div>
    </footer>
  );
}
