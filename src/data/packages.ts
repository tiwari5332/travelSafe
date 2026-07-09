import type { TravelPackage, TravelService, Testimonial } from '../types';

export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: 'kashi-darshan',
    title: 'Divine Kashi & Sarnath Tour',
    description: 'Experience the mystical spiritual charm of Varanasi, witness the grandeur of Ganga Aarti, visit the historic Kashi Vishwanath temple, and explore the tranquil ruins of Sarnath.',
    price: 7999,
    originalPrice: 9999,
    rating: 4.9,
    reviewsCount: 342,
    duration: '3 Days / 2 Nights',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800',
    category: 'spiritual',
    tags: ['Best Seller', 'Spiritual', 'Heritage'],
    highlights: [
      'Ganga Aarti at Dashashwamedh Ghat',
      'VIP Darshan at Kashi Vishwanath Corridor',
      'Early Morning boat ride on river Ganges',
      'Excursion to Sarnath archaeological site'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Ganga Aarti Experience',
        description: 'Receive a traditional welcome at the railway station/airport and transfer to the hotel. In the evening, witness the world-famous Ganga Aarti ceremony at Dashashwamedh Ghat from a private boat.'
      },
      {
        day: 2,
        title: 'Temple Pilgrimage & Sarnath Visit',
        description: 'Begin early with a boat ride to see the sunrise over the ghats. Visit Kashi Vishwanath, Annapurna, and Kaal Bhairav temples. In the afternoon, head to Sarnath where Lord Buddha delivered his first sermon.'
      },
      {
        day: 3,
        title: 'Local Craft Tour & Departure',
        description: 'Explore the local Banarasi saree weaving villages and taste traditional street food. In the afternoon, pack your bags and transfer to the airport or station for departure.'
      }
    ],
    inclusions: [
      '3-Star Hotel AC accommodation on twin sharing',
      'Daily breakfast and dinner',
      'Private AC sedan for transfers and sightseeing',
      'Boat ride tickets for evening Aarti and morning cruise',
      'English-speaking local guide'
    ],
    exclusions: [
      'Flight or Train tickets',
      'Monument entry fees',
      'Personal expenses, tips, and laundry',
      'Lunch and any beverages'
    ]
  },
  {
    id: 'buddhist-circuit',
    title: 'Sacred Buddhist Circuit Pilgrimage',
    description: 'A transformative spiritual journey connecting Varanasi (Sarnath), Bodhgaya, Rajgir, and Nalanda, capturing the places of Lord Buddha’s enlightenment and teachings.',
    price: 16499,
    originalPrice: 19999,
    rating: 4.8,
    reviewsCount: 184,
    duration: '5 Days / 4 Nights',
    image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=800',
    category: 'buddhist',
    tags: ['Pilgrimage', 'Spiritual', 'Buddhist Circuit'],
    highlights: [
      'Mahabodhi Temple complex in Bodhgaya',
      'Meditation session under the sacred Bodhi Tree',
      'Dhamek Stupa and Deer Park in Sarnath',
      'Nalanda ancient university ruins excursion'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Varanasi Arrival & Sarnath Exploration',
        description: 'Arrive in Varanasi and proceed to Sarnath. Visit the Dhamek Stupa, Mulgandhakuti Vihara, and the Archaeological Museum housing the Lion Capital of Ashoka.'
      },
      {
        day: 2,
        title: 'Travel to Bodhgaya',
        description: 'Drive from Varanasi to Bodhgaya (approx. 5 hours). Check into your hotel. Spend the evening in quiet reflection at the Mahabodhi Temple garden.'
      },
      {
        day: 3,
        title: 'Full Day in Bodhgaya',
        description: 'Visit the sacred Bodhi Tree where Buddha attained enlightenment. Tour international monasteries (Thai, Japanese, Tibetan) and stand in awe of the 80-foot Giant Buddha Statue.'
      },
      {
        day: 4,
        title: 'Excursion to Rajgir & Nalanda',
        description: 'Visit Gridhakuta Hill (Vulture Peak) and the Vishwa Shanti Stupa in Rajgir. Move on to Nalanda to explore the ruins of one of the world\'s oldest residential universities.'
      },
      {
        day: 5,
        title: 'Return and Departure',
        description: 'Return to Patna/Gaya or Varanasi for your onward flight or train journey.'
      }
    ],
    inclusions: [
      'AC accommodation with breakfast and dinner',
      'Private comfortable vehicle for all inter-city transfers',
      'Local guides at all major historical locations',
      'All toll taxes, parking fees, and driver allowances'
    ],
    exclusions: [
      'Any international or domestic airfare',
      'Camera fees at monument gates',
      'Lunch and optional adventure activities'
    ]
  },
  {
    id: 'kerala-backwaters',
    title: 'Wonders of Kerala & Houseboat Cruise',
    description: 'Immerse yourself in God’s Own Country. Breathe in the cool mountain breeze of Munnar tea plantations and sail along the tranquil, palm-fringed backwaters of Alleppey.',
    price: 24999,
    originalPrice: 28999,
    rating: 4.8,
    reviewsCount: 420,
    duration: '6 Days / 5 Nights',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=800',
    category: 'leisure',
    tags: ['Nature', 'Honeymoon', 'Relaxation'],
    highlights: [
      'Overnight stay in a private luxury houseboat',
      'Lush green tea plantation walk in Munnar',
      'Scenic waterfalls of Valara and Cheeyappara',
      'Exploring historical Fort Kochi and Chinese fishing nets'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive Kochi & Transfer to Munnar',
        description: 'Pick up from Kochi. Scenic drive to Munnar. En route, enjoy the beautiful Valara and Cheeyappara waterfalls. Check into the Munnar hill resort.'
      },
      {
        day: 2,
        title: 'Munnar Tea Gardens & Viewpoints',
        description: 'Explore Munnar. Visit Mattupetty Dam, Echo Point, Kundala Lake, and the Eravikulam National Park to spot the rare Nilgiri Tahr mountain goat.'
      },
      {
        day: 3,
        title: 'Munnar to Thekkady Wild Reserve',
        description: 'Drive to Thekkady. Take a spice plantation tour. In the evening, enjoy a boat cruise on Periyar Lake to watch wild elephants and exotic birds.'
      },
      {
        day: 4,
        title: 'Alleppey Houseboat Experience',
        description: 'Drive to Alleppey. Board your private luxury floating cottage (houseboat). Cruise along the narrow canals and enjoy traditional Kerala meals cooked on board.'
      },
      {
        day: 5,
        title: 'Houseboat check-out & Fort Kochi Tour',
        description: 'Disembark and drive back to Kochi. Explore Fort Kochi, the Dutch Palace, Jewish Synagogue, and walk along the beach to see the massive Chinese Fishing Nets.'
      },
      {
        day: 6,
        title: 'Departure',
        description: 'Check out and transfer to Kochi airport/railway station for your flight home.'
      }
    ],
    inclusions: [
      'Premium resort stays in Munnar & Thekkady',
      'Private 1-Bedroom AC Deluxe Houseboat stay with all meals included',
      'Daily breakfast at other hotels',
      'All local transfers in an AC Sedan',
      'Spice plantation entry fees'
    ],
    exclusions: [
      'Meals not mentioned in inclusions',
      'Periyar boat cruise ticket',
      'Airfare or train tickets'
    ]
  },
  {
    id: 'bali-gateway',
    title: 'Exotic Bali & Nusa Penida Luxury Tour',
    description: 'Escape to a tropical paradise. Explore the lush jungles of Ubud, visit majestic Hindu water temples, take a swing over rice terraces, and cruise to Nusa Penida\'s white cliffs.',
    price: 48999,
    originalPrice: 56999,
    rating: 4.9,
    reviewsCount: 295,
    duration: '7 Days / 6 Nights',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800',
    category: 'international',
    tags: ['Luxury', 'Tropical', 'Adventure'],
    highlights: [
      'Day trip to Kelingking Beach, Nusa Penida',
      'Ubud Bali Swing & Tegallalang Rice Terrace',
      'Sunsets at Tanah Lot and Uluwatu Sea Temples',
      'Traditional Kecak Fire Dance performance'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bali',
        description: 'Arrive at Ngurah Rai International Airport. Transfer to your luxury resort in Ubud. Spend the evening relaxing and recovering from the flight.'
      },
      {
        day: 2,
        title: 'Ubud Culture & Swing Adventure',
        description: 'Visit the sacred Monkey Forest. Experience the famous Bali Swing over the scenic Tegallalang Rice Terraces, followed by a visit to the holy spring water temple, Tirta Empul.'
      },
      {
        day: 3,
        title: 'Tanah Lot Sunset',
        description: 'Spend the morning at leisure or shopping. In the afternoon, head to Tanah Lot Temple, perched on a rock in the sea, to witness a spectacular sunset.'
      },
      {
        day: 4,
        title: 'Nusa Penida Island Tour',
        description: 'Board a speedboat to Nusa Penida. Visit the famous dinosaur-shaped cliff at Kelingking Beach, Broken Beach, and swim in the crystal-clear waters of Angel\'s Billabong.'
      },
      {
        day: 5,
        title: 'Water Sports & Uluwatu temple',
        description: 'Move to a beach resort in Kuta. Enjoy banana boat rides and jet-skiing in Benoa. In the evening, visit Uluwatu Temple and watch the sunset Kecak Dance.'
      },
      {
        day: 6,
        title: 'Leisure Day & Seminyak Spa',
        description: 'Indulge in a relaxing 2-hour traditional Balinese spa session. Spend the rest of the day shopping or checking out Seminyak beach clubs.'
      },
      {
        day: 7,
        title: 'Departure',
        description: 'Enjoy a leisurely breakfast. Transfer to the airport for your flight back home.'
      }
    ],
    inclusions: [
      '3 Nights in an Ubud Private Pool Villa, 3 Nights in a Kuta Beach Resort',
      'Daily international buffet breakfast',
      'Private English-speaking driver/guide for all land tours',
      'Speedboat transfers to/from Nusa Penida',
      '2-Hour Balinese Spa treatment'
    ],
    exclusions: [
      'International flights and Visa fees (VOA is ~$35)',
      'Water sports optional upgrades',
      'Lunch and dinner not specified'
    ]
  },
  {
    id: 'himalayan-adventure',
    title: 'Manali Adventure & Solang Valley Glamping',
    description: 'Unleash your inner adventurer. Experience trekking, paragliding over snow-capped valleys, river rafting in Beas River, and camping under the stars in luxurious dome tents.',
    price: 11999,
    originalPrice: 14999,
    rating: 4.7,
    reviewsCount: 154,
    duration: '5 Days / 4 Nights',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=800',
    category: 'adventure',
    tags: ['Adventure', 'Camping', 'Snow'],
    highlights: [
      'Tandem Paragliding in Solang Valley',
      'White water rafting in the Beas River',
      'Excursion through Atal Tunnel to Lahaul Valley',
      'Overnight glamping with campfire and live music'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive Manali & Local Exploration',
        description: 'Arrive in Manali. Check into your hotel. Visit the historical wooden Hadimba Devi Temple, Vashisht Hot Water Springs, and stroll on Mall Road.'
      },
      {
        day: 2,
        title: 'Solang Valley Adventure & Camp Shift',
        description: 'Drive to Solang Valley for a day of thrill. Experience paragliding, zorbing, and quad-biking. In the evening, check into your luxury glamping dome site.'
      },
      {
        day: 3,
        title: 'Atal Tunnel & Lahaul Valley',
        description: 'Drive through the marvel of engineering, the Atal Tunnel, to witness the transition from green slopes to the barren snow valleys of Sissu and Lahaul.'
      },
      {
        day: 4,
        title: 'River Rafting & Jogini Falls Trek',
        description: 'Begin the day with an exciting 7km white water rafting session in Kullu. After lunch, take a scenic 3km nature trek to the beautiful Jogini Waterfalls.'
      },
      {
        day: 5,
        title: 'Departure',
        description: 'Have breakfast by the riverside. Head to the bus terminal or Kullu airport for your return journey.'
      }
    ],
    inclusions: [
      '2 Nights hotel stay, 2 Nights luxury glamping dome tents',
      'Daily breakfast, evening tea, and dinner',
      'Campfire night with music and barbecue snacks',
      'All local sightseeing by private AC SUV',
      'Basic paragliding and river rafting safety gear'
    ],
    exclusions: [
      'Bus/Flight tickets to Manali',
      'Adventure activity tickets other than basic paragliding',
      'Personal winter wear rentals'
    ]
  },
  {
    id: 'dubai-luxury',
    title: 'Futuristic Dubai & Desert Safari Extravaganza',
    description: 'Discover the city of superlatives. Stand on the highest floor of Burj Khalifa, experience dune bashing in the desert, and sail on a traditional luxury dhow cruise.',
    price: 52999,
    originalPrice: 62999,
    rating: 4.8,
    reviewsCount: 220,
    duration: '5 Days / 4 Nights',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800',
    category: 'international',
    tags: ['Luxury', 'City Life', 'Best Seller'],
    highlights: [
      'Burj Khalifa 124th floor entry ticket',
      'Desert Safari with BBQ dinner & Belly Dance',
      'Aura Skypool/Infinity pool experience',
      'Luxury Marina Dhow Cruise dinner'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Dubai & Marina Dhow Cruise',
        description: 'Arrive in Dubai. Transfer to your 4-star city hotel. In the evening, board a wooden Dhow cruise at Dubai Marina. Enjoy a gourmet dinner under the glowing skyscrapers.'
      },
      {
        day: 2,
        title: 'Dubai City Tour & Burj Khalifa',
        description: 'Take a guided tour around Dubai: Jumeirah Mosque, Burj Al Arab (photo stop), Palm Jumeirah. In the afternoon, visit the massive Dubai Mall and ascend to Burj Khalifa\'s observation deck.'
      },
      {
        day: 3,
        title: 'Thrill Desert Safari',
        description: 'Morning at leisure for shopping. Around 3 PM, set off in a 4x4 Land Cruiser for dune bashing, sandboarding, and camel rides, ending with a traditional barbecue dinner show in the desert camp.'
      },
      {
        day: 4,
        title: 'Museum of the Future & Frame',
        description: 'Explore the architectural masterpiece, the Museum of the Future. Later, visit the Dubai Frame, which presents stunning views of both old and new Dubai.'
      },
      {
        day: 5,
        title: 'Shopping and Departure',
        description: 'Transfer to Dubai International Airport (DXB) for your flight back home.'
      }
    ],
    inclusions: [
      '4-star hotel stay with breakfast',
      'Dhow Cruise, Burj Khalifa (124th Floor), and Museum of the Future entry tickets',
      'Desert Safari with hotel pick-up and barbecue dinner',
      'All airport transfers and city sightseeing in private AC luxury van'
    ],
    exclusions: [
      'Dubai Tourist Visa fee (~$90)',
      'Tourism Dirham Tax (approx. $4 per room per night, paid directly)',
      'Any meals not explicitly listed'
    ]
  }
];

export const TRAVEL_SERVICES: TravelService[] = [
  {
    id: 'flights',
    title: 'Flight Bookings',
    description: 'Get access to domestic and international flights at competitive rates with our instant reservation support.',
    iconName: 'Plane',
    features: ['Instant Ticketing', 'LCC & Full Service Carriers', '24/7 Rescheduling Support']
  },
  {
    id: 'hotels',
    title: 'Hotel Reservations',
    description: 'Carefully vetted properties ranging from budget accommodations to ultra-luxury villas and resorts.',
    iconName: 'Hotel',
    features: ['Curated Properties', 'Exclusive Partner Discounts', 'Flexible Cancellation Options']
  },
  {
    id: 'cabs',
    title: 'Cab & Car Rentals',
    description: 'Safe and comfortable local & outstation transfers with certified professional drivers.',
    iconName: 'Car',
    features: ['Verified Fleet & Drivers', 'GPS Tracking & Safe Rides', 'Fixed Transparent Pricing']
  },
  {
    id: 'visas',
    title: 'Visa & Passport Consultancy',
    description: 'Seamless visa documentation and processing support for international travel by authorized visa experts.',
    iconName: 'FileText',
    features: ['High Success Rate', 'Document Pre-scrutiny', 'Expedited Visa Processing']
  },
  {
    id: 'cruises',
    title: 'Cruise Vacations',
    description: 'Book spectacular oceanic or river cruises around the globe with custom luxury itineraries.',
    iconName: 'Ship',
    features: ['Royal Caribbean & Star Cruises', 'All-Inclusive Packages', 'Exclusive Deck Bookings']
  },
  {
    id: 'air-ambulance',
    title: 'Emergency Air Ambulance',
    description: 'Critically fast air medical evacuation services for patient transfers nationwide with medical staff.',
    iconName: 'HeartPulse',
    features: ['24/7 Dispatch', 'ICU-Equipped Aircraft', 'Doctor & Nurse Onboard']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'review-1',
    name: 'Sanjeev Mishra',
    location: 'New Delhi, India',
    comment: 'Travel Safe managed our entire Buddhist Circuit pilgrimage. The hotels in Bodhgaya were premium, and the guide provided amazing insights. The Varanasi boat ride during sunrise was a spiritual peak!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'review-2',
    name: 'Anjali Sharma',
    location: 'Mumbai, India',
    comment: 'Our Bali honeymoon tour was flawless. Everything from airport pickup, private pool villa, to the Nusa Penida speedboats was handled perfectly. I didn\'t have to worry about a single detail.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'review-3',
    name: 'Robert Vance',
    location: 'London, UK',
    comment: 'I contacted them for visa consulting and tour planning in India. Outstanding communication! The Varanasi ghats tour was structured exceptionally well. High professional standards.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'review-4',
    name: 'Vikram Aditya',
    location: 'Bangalore, India',
    comment: 'Used their cab rentals for a week-long tour of Rajasthan and later their flight booking. Impeccable vehicles, polite drivers, and competitive prices. Highly recommended!',
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100'
  }
];
