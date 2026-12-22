import sadhuWalking from '../assets/sadhu-walking.webp';
import { nextBathingDay } from '../data/kumbh';
import { daysBetween, todayLocal } from '../lib/dates';
import type { OpenEnquiry } from '../lib/enquiry';
import TripPlanner from './TripPlanner';
import WhatsAppLink from './WhatsAppLink';

function countdown(days: number) {
  if (days === 0) return 'Today';
  return days === 1 ? '1 day to go' : `${days} days to go`;
}

export default function Hero({ onEnquire }: { onEnquire: OpenEnquiry }) {
  const today = todayLocal();
  const next = nextBathingDay(today);

  return (
    <section id="home" className="relative">
      <div className="on-dark relative overflow-hidden bg-sindoor text-white">
        <div className="wrap grid items-end gap-x-10 md:grid-cols-[1.1fr_1fr]">
          <div className="relative z-10 pt-10 md:self-center md:pt-16 md:pb-40">
            <h1 className="text-[clamp(3rem,6vw,5.25rem)]">Your journey, our priority</h1>
            <p className="mt-5 max-w-md text-xl">
              Take the holy dip at Haridwar, Prayagraj, Nashik or Ujjain. We help with your stay and travel.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#destinations" className="btn bg-marigold text-ink hover:bg-white">
                Find your Kumbh
              </a>
              <WhatsAppLink className="btn border-2 border-white max-md:hidden hover:bg-white hover:text-sindoor" />
            </div>
          </div>
          <div className="relative mx-auto mt-10 w-full max-w-88 md:mt-12 md:max-w-md">
            <div
              aria-hidden="true"
              className="sunrise absolute top-[2%] left-1/2 aspect-square w-[135%] -translate-x-1/2 rounded-full bg-marigold"
            />
            <img
              src={sadhuWalking}
              width={1280}
              height={1082}
              alt="A sadhu in saffron robes walking along the river bank at dusk"
              className="relative mt-[12%] aspect-[4/5] w-full rounded-t-full object-cover object-[46%_50%]"
            />
          </div>
        </div>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-20 w-full md:h-28"
        >
          <path fill="#12306b" d="M0 50C180 5 360 5 540 45s360 45 540 5 270-35 360-10v80H0Z" />
          <path fill="#fff" d="M0 88c200-35 380-25 560 0s380 25 560-5 230-20 320 0v37H0Z" />
        </svg>
      </div>
      <div className="wrap relative z-10 -mt-6 md:-mt-14">
        {next && (
          <a
            href="#haridwar"
            className="mb-3 inline-flex flex-wrap items-center gap-x-3 rounded-full bg-ink px-5 py-2 text-white hover:bg-sindoor-deep"
          >
            <strong className="font-semibold text-marigold">{countdown(daysBetween(today, next.date))}</strong>
            <span>
              {next.name} snan in Haridwar, {next.label}
            </span>
          </a>
        )}
        <TripPlanner onEnquire={onEnquire} />
      </div>
    </section>
  );
}
