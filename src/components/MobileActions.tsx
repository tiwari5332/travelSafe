import type { OpenEnquiry } from '../lib/enquiry';
import WhatsAppLink from './WhatsAppLink';

/** Keeps the two main actions in thumb reach on phones. */
export default function MobileActions({ onEnquire }: { onEnquire: OpenEnquiry }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_#2a0f0a26] md:hidden">
      <button type="button" onClick={() => onEnquire()} className="btn flex-1 bg-sindoor px-3 text-white">
        Plan my trip
      </button>
      <WhatsAppLink className="btn flex-1 border-2 border-ink px-3" />
    </div>
  );
}
