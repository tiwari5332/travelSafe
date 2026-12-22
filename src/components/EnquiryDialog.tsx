import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { DESTINATIONS } from '../data/kumbh';
import { emailEnquiry, hasEmail, enquiryWhatsAppUrl, validateEnquiry } from '../lib/enquiry';
import type { Enquiry, EnquiryErrors } from '../lib/enquiry';

interface EnquiryDialogProps {
  destination: string;
  onClose: () => void;
}

type Status = 'editing' | 'sending' | 'emailed' | 'not-emailed';

function todayLocal() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export default function EnquiryDialog({ destination, onClose }: EnquiryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [values, setValues] = useState<Enquiry>({
    name: '',
    phone: '',
    email: '',
    destination,
    travelDate: '',
    travellers: '1',
    message: '',
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>('editing');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const whatsAppLink = enquiryWhatsAppUrl(values);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(`enquiry-${firstInvalid}`)?.focus();
      return;
    }

    setStatus('sending');
    const emailed = emailEnquiry(values);
    // Must run inside the click, before any await, or browsers block the new tab.
    if (whatsAppLink) {
      const tab = window.open(whatsAppLink, '_blank');
      if (tab) tab.opener = null;
    }
    setStatus((await emailed) ? 'emailed' : 'not-emailed');
  };

  const control = (key: keyof Enquiry) => ({
    id: `enquiry-${key}`,
    name: key,
    value: values[key],
    onChange: (e: { target: { value: string } }) => {
      setValues({ ...values, [key]: e.target.value });
      setErrors({ ...errors, [key]: undefined });
    },
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `enquiry-${key}-error` : undefined,
    className: 'field',
  });

  const field = (key: keyof Enquiry, label: string, input: ReactNode, wide = false) => (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={`enquiry-${key}`} className="mb-1 block font-semibold">
        {label}
      </label>
      {input}
      {errors[key] && (
        <p id={`enquiry-${key}-error`} className="mt-1 text-base text-sindoor">
          {errors[key]}
        </p>
      )}
    </div>
  );

  const done = status === 'emailed' || status === 'not-emailed';

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="enquiry-title"
      className="m-auto max-h-[92dvh] w-[min(42rem,calc(100vw-1.5rem))] overflow-y-auto rounded-lg bg-white text-ink"
    >
      <div className="on-dark flex items-center justify-between gap-4 bg-sindoor py-4 pr-3 pl-6 text-white">
        <h2 id="enquiry-title" className="text-3xl">
          {done ? 'Your enquiry' : 'Contact us'}
        </h2>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
          className="grid size-11 place-items-center"
        >
          <X />
        </button>
      </div>

      {done ? (
        <div className="p-6" role="status">
          <p className="font-display text-2xl">
            {status === 'emailed'
              ? `Thank you, ${values.name.trim()}. We have your enquiry.`
              : hasEmail || !whatsAppLink
                ? 'We could not email your enquiry.'
                : 'One more step: press send in WhatsApp.'}
          </p>
          <p className="mt-3">
            {whatsAppLink
              ? status === 'emailed'
                ? 'Your details are also ready in WhatsApp. Press send there so we can reply in chat.'
                : 'Your details are filled in there. They reach us once you press send.'
              : status === 'emailed'
                ? 'We will get back to you on the phone number you gave.'
                : 'Please try again in a little while. Your details are still filled in.'}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {whatsAppLink && (
              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-sindoor text-white hover:bg-sindoor-deep"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Open WhatsApp
              </a>
            )}
            {status === 'not-emailed' && (
              <button type="button" onClick={() => setStatus('editing')} className="btn border-2 border-ink">
                Back to the form
              </button>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="grid gap-5 p-6 sm:grid-cols-2">
          {field('name', 'Your name', <input {...control('name')} type="text" autoComplete="name" />)}
          {field('phone', 'Phone or WhatsApp number', <input {...control('phone')} type="tel" autoComplete="tel" />)}
          {field('email', 'Email (optional)', <input {...control('email')} type="email" autoComplete="email" />)}
          {field(
            'destination',
            'Where do you want to go?',
            <select {...control('destination')}>
              <option value="">Choose a destination</option>
              {DESTINATIONS.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>,
          )}
          {field('travelDate', 'Travel date (optional)', <input {...control('travelDate')} type="date" min={todayLocal()} />)}
          {field('travellers', 'How many people?', <input {...control('travellers')} type="number" min={1} inputMode="numeric" />)}
          {field('message', 'Anything else? (optional)', <textarea {...control('message')} rows={3} />, true)}
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn w-full bg-sindoor text-white hover:bg-sindoor-deep disabled:opacity-70"
            >
              {status === 'sending' ? 'Sending…' : 'Send enquiry'}
            </button>
            <p className="mt-3 text-base text-ink/75">
              {whatsAppLink
                ? hasEmail
                  ? 'We receive this by email, and WhatsApp opens with the same details for you to send.'
                  : 'WhatsApp opens with these details filled in. Press send there to reach us.'
                : 'We receive this by email and use it only to answer your enquiry.'}
            </p>
          </div>
        </form>
      )}
    </dialog>
  );
}
