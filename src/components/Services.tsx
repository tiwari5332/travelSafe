import { BedDouble, Car, Plane } from 'lucide-react';

const SERVICES = [
  { Icon: BedDouble, title: 'Your stay', text: 'Tell us your dates and group size, and we look for rooms that suit you.' },
  { Icon: Car, title: 'Local travel', text: 'Cabs for station and airport pickups, the ghats and sightseeing.' },
  { Icon: Plane, title: 'Getting there', text: 'Help with flight bookings to the city nearest your Kumbh.' },
];

const STEPS = [
  'Send us your city, dates and group size.',
  'We reply with options for your stay and travel.',
  'You choose what suits you, and we arrange it.',
];

export default function Services() {
  return (
    <section id="services" className="on-dark bg-river py-16 text-white lg:py-24">
      <div className="wrap">
        <h2 className="max-w-2xl text-[clamp(2.25rem,4.5vw,3.75rem)]">You come for the snan. We arrange the rest.</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {SERVICES.map(({ Icon, title, text }) => (
            <li key={title} className="rounded-3xl bg-white/10 p-6 sm:p-8">
              <Icon className="size-10 text-marigold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-5 text-3xl">{title}</h3>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 text-3xl">How it works</h3>
        <ol className="mt-5 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step} className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-marigold font-display text-2xl text-ink"
              >
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
