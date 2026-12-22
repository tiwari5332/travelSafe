import { Check, ChevronDown } from 'lucide-react';

const PACKING = [
  'Photo ID, and a copy kept separately',
  'Warm layers for early mornings from January to March',
  'A dry change of clothes and a towel for after the dip',
  'Footwear that grips on wet steps',
  'Your regular medicines, with the prescription',
  'A card with a family phone number for children and elders',
];

const QUESTIONS = [
  {
    q: 'What is an Amrit Snan?',
    a: 'It is one of the main bathing days of the Kumbh, when the akharas go to the river in procession. These days were earlier called Shahi Snan. They draw the largest crowds.',
  },
  {
    q: 'Do I have to come on an Amrit Snan day?',
    a: 'No. Pilgrims bathe throughout the mela. Days between the main baths are usually calmer.',
  },
  {
    q: 'I am travelling with elders or children. Which day is better?',
    a: 'A day away from the main baths is usually easier, with less crowding and walking. Tell us about their needs in your enquiry so we can plan around them.',
  },
  {
    q: 'When should I reach the city?',
    a: 'For a main bathing day, plan to arrive at least a day before. Roads near the ghats are often closed to vehicles, so expect to walk.',
  },
  {
    q: 'Are the dates final?',
    a: 'Mela authorities can revise dates and arrangements. We check them with you before you book.',
  },
];

export default function PilgrimGuide() {
  return (
    <section id="guide" className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-24">
      <div>
        <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)]">Before you leave home</h2>
        <ul className="mt-7 grid gap-4">
          {PACKING.map((item) => (
            <li key={item} className="flex gap-3">
              <Check className="mt-0.5 size-6 shrink-0 text-sindoor" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)]">Pilgrims often ask</h2>
        <div className="mt-6">
          {QUESTIONS.map(({ q, a }, i) => (
            <details key={q} open={i === 0} className="group border-b border-ink/20">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold hover:text-sindoor">
                {q}
                <ChevronDown className="size-6 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-2xl pb-5">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
