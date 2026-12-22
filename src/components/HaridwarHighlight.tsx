import emblem from '../assets/kumbh-haridwar-emblem.webp';
import banner from '../assets/haridwar-banner.webp';
import { HARIDWAR_BATHING_DAYS } from '../data/kumbh';

export default function HaridwarHighlight({ onEnquire }: { onEnquire: (destination: string) => void }) {
  return (
    <section id="haridwar" className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
      <img
        src={emblem}
        width={1100}
        height={1100}
        loading="lazy"
        alt="Kumbh Haridwar 2027 emblem: the Ganga at sunrise, a pilgrim offering water and a statue of Shiva"
        className="mx-auto w-full max-w-xl"
      />
      <div>
        <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)]">Haridwar Kumbh 2027, from 14 January</h2>
        <img
          src={banner}
          width={720}
          height={240}
          loading="lazy"
          alt="Har Ki Pauri in Haridwar at dusk, with the words Kumbh 2027 Haridwar in Hindi"
          className="mt-6 w-full"
        />
        <h3 className="mt-7 text-2xl">Bathing days</h3>
        <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
          {HARIDWAR_BATHING_DAYS.map((day) => (
            <li key={day.date} className="flex items-baseline gap-3 border-b border-ink/15 py-2">
              <time dateTime={day.date} className="w-16 shrink-0 font-semibold text-sindoor">
                {day.label}
              </time>
              <span>
                {day.name}
                {day.amrit && (
                  <span className="ml-2 inline-block rounded bg-marigold px-2 text-sm font-semibold">
                    Amrit Snan
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-base text-ink/75">
          Dates are provisional and can change. We confirm them with you before you book.
        </p>
        <button
          type="button"
          onClick={() => onEnquire('Haridwar')}
          className="btn mt-6 bg-sindoor text-white hover:bg-sindoor-deep"
        >
          Plan my Haridwar trip
        </button>
      </div>
    </section>
  );
}
