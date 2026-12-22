import { BedDouble, Car, Plane } from 'lucide-react';

const SERVICES = [
  { Icon: BedDouble, title: 'Your stay', text: 'Tell us your dates and group size, and we look for rooms that suit you.' },
  { Icon: Car, title: 'Local travel', text: 'Cabs for station and airport pickups, the ghats and sightseeing.' },
  { Icon: Plane, title: 'Getting there', text: 'Help with flight bookings to the city nearest your Kumbh.' },
];

export default function Services() {
  return (
    <section id="services" className="on-dark bg-river py-16 text-white lg:py-24">
      <div className="wrap">
        <h2 className="max-w-2xl text-[clamp(2.25rem,4.5vw,3.5rem)]">You come for the snan. We arrange the rest.</h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {SERVICES.map(({ Icon, title, text }) => (
            <li key={title}>
              <Icon className="size-10 text-marigold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-4 text-3xl">{title}</h3>
              <p className="mt-2 max-w-sm">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
