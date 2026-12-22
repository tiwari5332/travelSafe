import emblem from '../assets/kumbh-haridwar-emblem.webp';
import banner from '../assets/haridwar-banner.webp';
import { HARIDWAR_BATHING_DAYS, nextBathingDay } from '../data/kumbh';
import { todayLocal } from '../lib/dates';
import type { OpenEnquiry } from '../lib/enquiry';

export default function HaridwarHighlight({ onEnquire }: { onEnquire: OpenEnquiry }) {
  const today = todayLocal();
  const next = nextBathingDay(today);

  return (
    <section id="haridwar" className="wrap py-16 lg:py-24">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_1.3fr] lg:gap-16">
        <img
          src={emblem}
          width={1100}
          height={1100}
          loading="lazy"
          alt="Kumbh Haridwar 2027 emblem: the Ganga at sunrise, a pilgrim offering water and a statue of Shiva"
          className="mx-auto w-full max-w-md"
        />
        <div>
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)]">Haridwar Kumbh 2027: pick your bathing day</h2>
          <p className="mt-4 max-w-xl text-xl">
            Amrit Snan days are the main baths and the most crowded. For a calmer dip, choose one of the other days.
          </p>
          <img
            src={banner}
            width={720}
            height={240}
            loading="lazy"
            alt="Har Ki Pauri in Haridwar at dusk, with the words Kumbh 2027 Haridwar in Hindi"
            className="mt-6 w-full rounded-3xl"
          />
        </div>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {HARIDWAR_BATHING_DAYS.map((day) => {
          const past = day.date < today;
          return (
            <li key={day.date}>
              <button
                type="button"
                disabled={past}
                onClick={() => onEnquire({ destination: 'Haridwar', travelDate: day.date })}
                className={`flex h-full w-full flex-col items-start rounded-3xl p-4 text-left transition-colors sm:p-5 ${
                  day.amrit ? 'bg-marigold' : 'bg-river/8'
                } ${past ? 'cursor-default opacity-50' : 'hover:bg-sindoor hover:text-white'}`}
              >
                <time dateTime={day.date} className="font-display text-3xl sm:text-4xl">
                  {day.label}
                </time>
                <span className="mt-2 leading-snug">{day.name}</span>
                {(day.amrit || past || day === next) && (
                  <span className="mt-1 font-semibold">
                    {[day.amrit && 'Amrit Snan', past && 'Over', day === next && 'Next bathing day']
                      .filter(Boolean)
                      .join(', ')}
                  </span>
                )}
              </button>
            </li>
          );
        })}
        <li className="self-center p-4 text-base text-ink/75 sm:p-5">
          Tap a date to ask about it. Dates are provisional, and we confirm them before you book.
        </li>
      </ul>
    </section>
  );
}
