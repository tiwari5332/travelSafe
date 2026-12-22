import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { DESTINATIONS } from '../data/kumbh';
import { todayLocal } from '../lib/dates';
import type { OpenEnquiry } from '../lib/enquiry';

export default function TripPlanner({ onEnquire }: { onEnquire: OpenEnquiry }) {
  const [destination, setDestination] = useState('Haridwar');
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState('2');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onEnquire({ destination, travelDate, travellers });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Plan a trip"
      className="grid gap-4 rounded-3xl bg-white p-5 text-ink shadow-[0_18px_50px_#2a0f0a40] sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.7fr_auto] lg:items-end lg:p-6"
    >
      <label className="block font-semibold">
        Where to?
        <select value={destination} onChange={(e) => setDestination(e.target.value)} className="field mt-1 h-12 font-normal">
          {DESTINATIONS.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label className="block font-semibold">
        When?
        <input
          type="date"
          min={todayLocal()}
          value={travelDate}
          onChange={(e) => setTravelDate(e.target.value)}
          className="field mt-1 h-12 font-normal"
        />
      </label>
      <label className="block font-semibold">
        People
        <input
          type="number"
          min={1}
          inputMode="numeric"
          value={travellers}
          onChange={(e) => setTravellers(e.target.value)}
          className="field mt-1 h-12 font-normal"
        />
      </label>
      <button type="submit" className="btn self-end bg-sindoor text-white hover:bg-sindoor-deep">
        Plan my trip
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
    </form>
  );
}
