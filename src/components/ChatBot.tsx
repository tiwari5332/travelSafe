import { useEffect, useRef, useState } from 'react';
import { Bot, X } from 'lucide-react';
import { CITIES } from '../data/kumbh';
import type { OpenEnquiry } from '../lib/enquiry';
import WhatsAppLink from './WhatsAppLink';

const TOPICS = [
  ...CITIES.map((city) => ({
    question: city.name,
    destination: city.name,
    answer: `${city.event}: ${city.when}. ${city.detail}`,
  })),
  {
    question: 'Stay and travel',
    destination: '',
    answer: 'We can help with rooms, cabs and flights. Send us your dates and group size to get started.',
  },
];

interface Message {
  from: 'bot' | 'visitor';
  text: string;
}

const GREETING: Message = { from: 'bot', text: 'Namaste! Which Kumbh would you like to know about?' };

export default function ChatBot({ onEnquire }: { onEnquire: OpenEnquiry }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [destination, setDestination] = useState('');
  const logRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, open]);

  const ask = (topic: (typeof TOPICS)[number]) => {
    setDestination(topic.destination);
    setMessages([...messages, { from: 'visitor', text: topic.question }, { from: 'bot', text: topic.answer }]);
  };

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <div className="fixed right-4 bottom-22 z-40 md:bottom-6 flex flex-col items-end gap-3">
      {open && (
        <section
          id="chat-panel"
          aria-label="Chat with Gyan Kumbh"
          onKeyDown={(e) => e.key === 'Escape' && close()}
          className="flex max-h-[min(34rem,calc(100dvh-11rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_12px_40px_#2a0f0a59]"
        >
          <h2 className="bg-river px-4 py-3 text-xl text-white">Ask Gyan Kumbh</h2>
          <div ref={logRef} role="log" className="flex min-h-24 flex-1 flex-col gap-3 overflow-y-auto p-4 text-base">
            {messages.map((message, i) => (
              <p
                key={i}
                className={`max-w-[85%] rounded-2xl px-3 py-2 ${
                  message.from === 'bot' ? 'self-start bg-river/10' : 'self-end bg-river text-white'
                }`}
              >
                {message.text}
              </p>
            ))}
          </div>
          <div className="border-t border-ink/15 p-4">
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((topic) => (
                <button
                  key={topic.question}
                  type="button"
                  onClick={() => ask(topic)}
                  className="min-h-11 rounded-full border-2 border-river px-4 text-base text-river hover:bg-river hover:text-white"
                >
                  {topic.question}
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onEnquire({ destination });
                }}
                className="btn flex-1 bg-sindoor px-3 whitespace-nowrap text-white hover:bg-sindoor-deep"
              >
                Send an enquiry
              </button>
              <WhatsAppLink className="btn flex-1 border-2 border-ink px-3 whitespace-nowrap" />
            </div>
          </div>
        </section>
      )}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? 'Close chat' : 'Open chat'}
        className="grid size-16 place-items-center rounded-full bg-river text-white shadow-[0_6px_20px_#2a0f0a66] ring-3 ring-white hover:bg-ink"
      >
        {open ? <X className="size-7" /> : <Bot className="size-8" />}
      </button>
    </div>
  );
}
