export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TravelPackage {
  id: string;
  title: string;
  description: string;
  price: number; // in INR or USD, e.g., 12500
  originalPrice?: number; // for displaying discount
  rating: number; // e.g. 4.8
  reviewsCount: number;
  duration: string; // e.g., "3 Days / 2 Nights"
  image: string; // URL to high-quality image
  category: 'spiritual' | 'buddhist' | 'leisure' | 'international' | 'adventure';
  tags: string[]; // e.g., ['Popular', 'Pilgrimage', 'Luxury']
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
}

export interface TravelService {
  id: string;
  title: string;
  description: string;
  iconName: 'Plane' | 'Hotel' | 'Car' | 'FileText' | 'Ship' | 'HeartPulse';
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  comment: string;
  rating: number;
  avatar: string;
}
