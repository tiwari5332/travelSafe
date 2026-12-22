import { useState } from 'react';
import { ArrowRight, Landmark, Plane, TrainFront } from 'lucide-react';
import { CITIES } from '../data/kumbh';
import type { OpenEnquiry } from '../lib/enquiry';

export default function Destinations({ onEnquire }: { onEnquire: OpenEnquiry }) {
  const [selected, setSelected] = useState(CITIES[0].name);
  const city = CITIES.find((c) => c.name === selected) ?? CITIES[0];

  const facts = [
    { Icon: TrainFront, label: 'By train', text: city.train },
    { Icon: Plane, label: 'By air', text: city.air },
    { Icon: Landmark, label: 'Do not miss', text: city.places.join(', ') },
  ];

  return (
    <section id="destinations" className="bg-marigold py-16 lg:py-24">
      <div className="wrap">
        <h2 className="max-w-2xl text-[clamp(2.25rem,4.5vw,3.75rem)]">Which Kumbh is calling you?</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-[18rem_1fr]">
          <div role="group" aria-label="Choose a city" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {CITIES.map((c) => (
              <button
                key={c.name}
                type="button"
                aria-pressed={c.name === selected}
                onClick={() => setSelected(c.name)}
                className={`rounded-3xl px-5 py-4 text-left transition-colors ${
                  c.name === selected ? 'bg-ink text-white' : 'bg-white/45 hover:bg-white'
                }`}
              >
                <span className="block font-display text-2xl sm:text-3xl">{c.name}</span>
                <span className="block text-base">{c.river}</span>
              </button>
            ))}
          </div>
          <div aria-live="polite" className="flex flex-col rounded-3xl bg-white p-6 sm:p-9">
            <h3 className="text-[clamp(2rem,4vw,3rem)] text-sindoor">{city.event}</h3>
            <p className="mt-2 text-xl font-semibold">{city.when}</p>
            <p className="mt-2 max-w-2xl">{city.detail}</p>
            <dl className="mt-7 grid gap-6 sm:grid-cols-3">
              {facts.map(({ Icon, label, text }) => (
                <div key={label}>
                  <dt className="flex items-center gap-2 font-semibold">
                    <Icon className="size-6 text-sindoor" strokeWidth={1.75} aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1">{text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto pt-8">
              <button
                type="button"
                onClick={() => onEnquire({ destination: city.name })}
                className="btn bg-sindoor text-white hover:bg-sindoor-deep"
              >
                Plan my {city.name} trip
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
