const EMAIL = (import.meta.env.VITE_ENQUIRY_EMAIL ?? '').trim();
const WHATSAPP = (import.meta.env.VITE_WHATSAPP_NUMBER || '919169540599').replace(/\D/g, '');

export const whatsAppDisplay = WHATSAPP.replace(/^91(\d{5})(\d{5})$/, '+91 $1 $2');
export const hasEmail = EMAIL !== '';
export const hasWhatsApp = WHATSAPP !== '';

export interface Enquiry {
  name: string;
  phone: string;
  email: string;
  destination: string;
  travelDate: string;
  travellers: string;
  message: string;
}

/** Opens the enquiry form, with any fields the visitor has already chosen. */
export type OpenEnquiry = (preset?: Partial<Enquiry>) => void;

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const digits = e.phone.replace(/\D/g, '');
  const people = Number(e.travellers);
  if (!e.name.trim()) errors.name = 'Enter your name.';
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a phone number with at least 10 digits.';
  }
  if (e.email.trim() && !/^\S+@\S+\.\S+$/.test(e.email.trim())) {
    errors.email = 'Check this email address, or leave it empty.';
  }
  if (!e.destination) errors.destination = 'Choose a destination.';
  if (!Number.isInteger(people) || people < 1) {
    errors.travellers = 'Enter how many people are travelling.';
  }
  return errors;
}

function enquiryFields(e: Enquiry): Record<string, string> {
  return {
    Name: e.name.trim(),
    Phone: e.phone.trim(),
    Email: e.email.trim() || 'Not given',
    Destination: e.destination,
    'Travel date': e.travelDate || 'Not decided',
    Travellers: e.travellers,
    Message: e.message.trim() || 'None',
  };
}

/** A chat link to the business number, or null when no number is configured. */
export function whatsAppUrl(text: string): string | null {
  return hasWhatsApp ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}` : null;
}

export function enquiryWhatsAppUrl(e: Enquiry): string | null {
  const lines = Object.entries(enquiryFields(e)).map(([label, value]) => `${label}: ${value}`);
  return whatsAppUrl(['New enquiry for Gyan Kumbh', ...lines].join('\n'));
}

/** Emails the enquiry through FormSubmit. Resolves to true only when it was accepted. */
export async function emailEnquiry(e: Enquiry): Promise<boolean> {
  if (!EMAIL) return false;
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(EMAIL)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      // Opening WhatsApp can put this page in the background before the request ends.
      keepalive: true,
      body: JSON.stringify({
        ...enquiryFields(e),
        ...(e.email.trim() && { _replyto: e.email.trim() }),
        _subject: `Kumbh enquiry: ${e.destination}, ${e.name.trim()}`,
        _template: 'table',
      }),
    });
    const result = await response.json();
    // FormSubmit answers 200 with success "false" until the address is activated.
    return response.ok && String(result.success) === 'true';
  } catch {
    return false;
  }
}
