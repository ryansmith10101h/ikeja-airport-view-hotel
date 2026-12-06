export interface Room {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  pricePerNight: number | null; // in Naira (NGN); null when rate is on request
  priceUsd: number;
  originalPrice?: number;
  capacity: {
    adults: number;
    children: number;
  };
  capacityLabel?: string;
  bedType: string;
  sizeSqM: number;
  images: string[];
  featuredImage: string;
  amenities: string[];
  features: string[];
  isAvailable: boolean;
  isFeatured?: boolean;
  category: 'Standard' | 'Deluxe' | 'Executive' | 'Suite' | 'Apartment' | 'Transit';
  airportView: boolean;
}

export interface HotelSpace {
  id: string;
  title: string;
  capacityLabel?: string;
  description: string;
  image: string;
}

export interface Booking {
  id: string;
  referenceNumber: string;
  roomId: string;
  roomName: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkInDate: string;
  checkOutDate: string;
  guestsCount: number;
  totalNights: number;
  roomPriceTotal: number;
  airportPickup: boolean;
  flightNumber?: string;
  arrivalTime?: string;
  specialRequests?: string;
  totalAmount: number;
  paymentStatus: 'pending' | 'paid_on_arrival' | 'confirmed' | 'cancelled';
  bookingStatus: 'pending' | 'confirmed' | 'checked_in' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  serviceType: 'general' | 'airport_transit' | 'events_banquet' | 'corporate_booking' | 'dining_reservation';
  status: 'new' | 'in_progress' | 'resolved';
  createdAt: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'Breakfast' | 'Starters & Grills' | 'Nigerian Heritage' | 'Continental & Mains' | 'Rooftop Bar & Cocktails' | 'Desserts';
  description: string;
  price: number; // in Naira
  isChefSpecial?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  image?: string;
}

export interface Review {
  id: string;
  guestName: string;
  guestLocation: string;
  rating: number;
  date: string;
  comment: string;
  verifiedStay: boolean;
  roomStayed: string;
  source: 'Google Reviews' | 'Direct Guest' | 'TripAdvisor';
}

export interface Amenity {
  icon: string;
  title: string;
  description: string;
  badge?: string;
}

export interface FAQ {
  question: string;
  answer: string;
  category: 'Airport & Transit' | 'Rooms & Booking' | 'Payment & Check-in' | 'Facilities & Security';
}
