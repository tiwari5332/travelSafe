import Brand from './Brand';

export default function Footer({ onEnquire }: { onEnquire: () => void }) {
  return (
    <footer className="on-dark bg-ink pt-10 pb-28 text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <Brand />
        <button type="button" onClick={() => onEnquire()} className="min-h-11 underline underline-offset-4">
          Contact us
        </button>
        <p className="text-base">© {new Date().getFullYear()} Gyan Kumbh Tourism &amp; Hospitality</p>
      </div>
    </footer>
  );
}
