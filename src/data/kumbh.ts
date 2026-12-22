export interface KumbhCity {
  name: string;
  river: string;
  event: string;
  when: string;
  detail: string;
  train: string;
  air: string;
  places: string[];
}

// Dates checked on 22 December 2026. Recheck against each mela administration before editing.
export const CITIES: KumbhCity[] = [
  {
    name: 'Haridwar',
    river: 'Ganga',
    event: 'Kumbh 2027',
    when: '14 January to 20 April 2027',
    detail: 'Bathing at Har Ki Pauri, with Amrit Snan days in March and April.',
    train: 'Haridwar Junction',
    air: 'Jolly Grant Airport, Dehradun',
    places: ['Har Ki Pauri', 'Mansa Devi temple', 'Chandi Devi temple'],
  },
  {
    name: 'Prayagraj',
    river: 'Triveni Sangam',
    event: 'Magh Mela 2027',
    when: '15 January to 6 March 2027',
    detail: 'The yearly mela where the Ganga, Yamuna and Saraswati meet.',
    train: 'Prayagraj Junction',
    air: 'Prayagraj Airport',
    places: ['Triveni Sangam', 'Bade Hanuman temple', 'Akshayavat'],
  },
  {
    name: 'Nashik',
    river: 'Godavari',
    event: 'Simhastha Kumbh 2027',
    when: 'Amrit Snan in August and September 2027',
    detail: 'Main baths on 2 August, 31 August and 11 September, with Trimbakeshwar nearby.',
    train: 'Nashik Road',
    air: 'Nashik Airport, Ozar',
    places: ['Ramkund', 'Panchavati', 'Trimbakeshwar temple'],
  },
  {
    name: 'Ujjain',
    river: 'Kshipra',
    event: 'Simhastha 2028',
    when: 'Spring 2028',
    detail: 'The Simhastha in the city of Mahakal. Ask us for dates as they are confirmed.',
    train: 'Ujjain Junction',
    air: 'Indore Airport',
    places: ['Ram Ghat', 'Mahakaleshwar temple', 'Kal Bhairav temple'],
  },
];

export interface BathingDay {
  date: string;
  label: string;
  name: string;
  amrit?: boolean;
}

export const HARIDWAR_BATHING_DAYS: BathingDay[] = [
  { date: '2027-01-14', label: '14 Jan', name: 'Makar Sankranti' },
  { date: '2027-02-06', label: '6 Feb', name: 'Mauni Amavasya' },
  { date: '2027-02-11', label: '11 Feb', name: 'Basant Panchami' },
  { date: '2027-02-20', label: '20 Feb', name: 'Magh Purnima' },
  { date: '2027-03-06', label: '6 Mar', name: 'Mahashivratri', amrit: true },
  { date: '2027-03-08', label: '8 Mar', name: 'Phalguna Amavasya', amrit: true },
  { date: '2027-03-15', label: '15 Mar', name: 'Dev Doli', amrit: true },
  { date: '2027-04-07', label: '7 Apr', name: 'Nav Samvatsar' },
  { date: '2027-04-14', label: '14 Apr', name: 'Mesh Sankranti', amrit: true },
  { date: '2027-04-15', label: '15 Apr', name: 'Ram Navami' },
  { date: '2027-04-20', label: '20 Apr', name: 'Chaitra Purnima' },
];

export const DESTINATIONS = [...CITIES.map((c) => c.name), 'More than one city', 'Not sure yet'];

/** The first Haridwar bathing day that is not over, or undefined after the last one. */
export function nextBathingDay(today: string): BathingDay | undefined {
  return HARIDWAR_BATHING_DAYS.find((day) => day.date >= today);
}
