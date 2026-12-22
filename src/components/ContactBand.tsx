import type { OpenEnquiry } from '../lib/enquiry';
import WhatsAppLink from './WhatsAppLink';

export default function ContactBand({ onEnquire }: { onEnquire: OpenEnquiry }) {
  return (
    <section id="contact" className="on-dark bg-sindoor py-16 text-white lg:py-20">
      <div className="wrap flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)]">Tell us when you want to go</h2>
          <p className="mt-4 text-xl">Share your dates and group size, and we will get back to you about your trip.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onEnquire()}
            className="btn bg-marigold text-ink hover:bg-white"
          >
            Contact us
          </button>
          <WhatsAppLink className="btn border-2 border-white hover:bg-white hover:text-sindoor" />
        </div>
      </div>
    </section>
  );
}
