import { MessageCircle } from 'lucide-react';
import { whatsAppUrl } from '../lib/enquiry';

interface WhatsAppLinkProps {
  className: string;
  text?: string;
}

/** Renders nothing until a WhatsApp number is configured. */
export default function WhatsAppLink({
  className,
  text = 'Namaste, I would like to know more about your Kumbh tours.',
}: WhatsAppLinkProps) {
  const url = whatsAppUrl(text);
  if (!url) return null;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      <MessageCircle className="size-5" aria-hidden="true" />
      WhatsApp us
    </a>
  );
}
