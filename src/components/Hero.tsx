import sadhuWalking from '../assets/sadhu-walking.webp';
import WhatsAppLink from './WhatsAppLink';

export default function Hero({ onEnquire }: { onEnquire: () => void }) {
  return (
    <section id="home" className="on-dark grid bg-sindoor text-white md:min-h-[min(42rem,calc(100svh-4.5rem))] md:grid-cols-2">
      <img
        src={sadhuWalking}
        width={1280}
        height={1082}
        alt="A sadhu in saffron robes walking along the river bank at dusk"
        className="h-[42svh] w-full object-cover object-[45%_30%] md:order-2 md:h-full"
      />
      <div className="flex flex-col justify-center px-[clamp(1rem,5vw,3rem)] py-10 md:py-16 xl:pl-[max(3rem,calc((100vw-77.5rem)/2+3rem))]">
        <h1 className="text-[clamp(2.75rem,6vw,5rem)]">Your journey, our priority</h1>
        <p className="mt-5 max-w-md text-xl">
          Kumbh tours to Haridwar, Prayagraj, Nashik and Ujjain, with your stay and travel looked after.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onEnquire()}
            className="btn bg-marigold text-ink hover:bg-white"
          >
            Send an enquiry
          </button>
          <WhatsAppLink className="btn border-2 border-white hover:bg-white hover:text-sindoor" />
        </div>
      </div>
    </section>
  );
}
