import { ArrowRight } from 'lucide-react';
import { CITIES } from '../data/kumbh';

export default function Destinations({ onEnquire }: { onEnquire: (destination: string) => void }) {
  return (
    <section id="destinations" className="bg-marigold py-16 lg:py-24">
      <div className="wrap">
        <h2 className="max-w-2xl text-[clamp(2.25rem,4.5vw,3.5rem)]">Four cities, four sacred waters</h2>
        <ul className="mt-10 border-t-2 border-ink">
          {CITIES.map((city) => (
            <li
              key={city.name}
              className="grid gap-x-8 gap-y-3 border-b-2 border-ink py-7 md:grid-cols-[1fr_1.6fr_14rem] md:items-center"
            >
              <div>
                <h3 className="text-4xl">{city.name}</h3>
                <p>{city.river}</p>
              </div>
              <div>
                <p className="text-xl font-semibold">{city.event}</p>
                <p className="font-semibold">{city.when}</p>
                <p className="mt-1">{city.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => onEnquire(city.name)}
                className="btn justify-self-start bg-ink text-white hover:bg-sindoor-deep"
              >
                Ask about {city.name}
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
