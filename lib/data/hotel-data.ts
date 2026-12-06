import { Room, MenuItem, Review, Amenity, FAQ, HotelSpace } from '../types';
import { HOTEL_IMAGES, HOTEL_IMAGE_FALLBACKS } from '../hotelMedia';

export const HOTEL_INFO = {
  name: "Ikeja Airport View Hotel & Apartments",
  shortName: "Ikeja Airport View",
  tagline: "Comfortable accommodation with the convenience of Ikeja and airport access.",
  description:
    "Located at 6 Olaide Tomori Street, Ikeja, Lagos 101233, Ikeja Airport View Hotel & Apartments offers serviced apartments and comfortable guest rooms approx. 1 km from the Local Airport and 3 km from Murtala Muhammed International Airport, close to Computer Village and Ikeja Train Station.",
  address: "6 Olaide Tomori Street, Ikeja, Lagos 101233",
  phone: "+234 916 001 0007",
  phoneAlt: "+234 916 001 0007",
  whatsapp: "2349160010007",
  email: "ikejaairportview@gmail.com",
  frontDeskEmail: "ikejaairportview@gmail.com",
  instagram: "@ikejaairportviewhotel",
  instagramUrl: "https://www.instagram.com/ikejaairportviewhotel/",
  legacySiteUrl: "https://ikejaairportviewapartment.com/",
  proximityNote:
    "Located approx. 1 km from the Local Airport and 3 km from Murtala Muhammed International Airport, close to Computer Village and Ikeja Train Station.",
  coordinates: {
    lat: 6.5964,
    lng: 3.3421,
  },
  checkInTime: "02:00 PM",
  checkOutTime: "12:00 PM",
  transitDayUseHours: "Flexible short-stay & day-use blocks available",
  airportProximity:
    "Approx. 1 km from the Local Airport and 3 km from Murtala Muhammed International Airport.",
  powerSupply: "24-hour power supply",
  security: "24-hour on-site security personnel",
  wifi: "Free Wi-Fi throughout the property",
  spaces: [
    {
      id: "rooftop",
      title: "Rooftop Lounge & Bar",
      capacityLabel: "Open-Air Terrace",
      description:
        "Soft drinks, wines, and beverages in a relaxed rooftop setting overlooking the local airport and Ikeja train station area.",
      image: HOTEL_IMAGES.rooftop,
    },
    {
      id: "conference",
      title: "Conference Centre",
      capacityLabel: "Up to 25 Guests",
      description:
        "Equipped meeting and event space accommodating up to 25 guests.",
      image: HOTEL_IMAGES.conference,
    },
  ] as HotelSpace[],
};

export const ROOMS_DATA: Room[] = [
  {
    id: "room-serviced-apartment",
    slug: "serviced-apartment-suite",
    name: "Apartment",
    tagline:
      "Spacious serviced apartment with 1 bedroom, 2 bathrooms, living area, and kitchenette.",
    description:
      "Our Apartment offers generous space and home-away-from-home convenience in Ikeja. Designed for 2 guests with 1 bed and 2 bathrooms, a comfortable seating area, kitchenette essentials, and 24-hour power supply.",
    pricePerNight: 95000,
    priceUsd: 65,
    capacity: { adults: 2, children: 0 },
    capacityLabel: "2 Guests • 1 Bed • 2 Bath",
    bedType: "1 Bed • 2 Bath",
    sizeSqM: 55,
    isAvailable: true,
    isFeatured: false,
    category: "Apartment",
    airportView: false,
    featuredImage: HOTEL_IMAGES.apartment,
    images: [
      HOTEL_IMAGES.apartment,
      HOTEL_IMAGE_FALLBACKS[HOTEL_IMAGES.apartment],
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    ],
    amenities: [
      "2 Guests • 1 Bed • 2 Bath",
      "Living Room & Kitchenette",
      "Free Wi-Fi",
      "24-hour power supply",
      "Air Conditioning & Flat-Screen TV",
      "Laundry & Dry-Cleaning Service Available",
      "Airport Shuttle on Request (Fee Applies)",
    ],
    features: ["1 Bed • 2 Bath", "Kitchenette", "Free Wi-Fi", "24-Hour Power"],
  },
  {
    id: "room-airport-view",
    slug: "airport-view-room",
    name: "Airport View Room",
    tagline:
      "Elevated views toward the local airport corridor, designed for restful transit and business stays.",
    description:
      "Positioned with views toward the airport corridor, the Airport View Room accommodates 2 guests with 1 bed and 1 en-suite bathroom, air conditioning, work desk, and free Wi-Fi.",
    pricePerNight: 85000,
    priceUsd: 58,
    capacity: { adults: 2, children: 0 },
    capacityLabel: "2 Guests • 1 Bed • 1 Bath",
    bedType: "1 Bed • 1 Bath",
    sizeSqM: 34,
    isAvailable: true,
    isFeatured: true,
    category: "Deluxe",
    airportView: true,
    featuredImage: HOTEL_IMAGES.airportViewRoom,
    images: [
      HOTEL_IMAGES.airportViewRoom,
      HOTEL_IMAGE_FALLBACKS[HOTEL_IMAGES.airportViewRoom],
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
    ],
    amenities: [
      "2 Guests • 1 Bed • 1 Bath",
      "Airport Corridor Views",
      "Airport Shuttle on Request (Fee Applies)",
      "Free Wi-Fi",
      "24-hour power supply",
      "Flat-Screen TV & Work Desk",
      "24-Hour Room Service",
    ],
    features: ["Airport View", "1 Bed • 1 Bath", "Free Wi-Fi", "24-Hour Power"],
  },
  {
    id: "room-deluxe",
    slug: "deluxe-room",
    name: "Dulux Room",
    tagline:
      "Well-appointed executive room ideal for solo business travellers and short stays.",
    description:
      "Our Dulux Room provides comfortable accommodation for 1 guest with 1 private bathroom, air conditioning, workspace, free Wi-Fi, and 24-hour room service access.",
    pricePerNight: 70000,
    priceUsd: 48,
    capacity: { adults: 1, children: 0 },
    capacityLabel: "1 Guest • 1 Bath",
    bedType: "1 Guest • 1 Bath",
    sizeSqM: 28,
    isAvailable: true,
    isFeatured: false,
    category: "Deluxe",
    airportView: false,
    featuredImage: HOTEL_IMAGES.duluxRoom,
    images: [
      HOTEL_IMAGES.duluxRoom,
      HOTEL_IMAGE_FALLBACKS[HOTEL_IMAGES.duluxRoom],
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    ],
    amenities: [
      "1 Guest • 1 Bath",
      "Free Wi-Fi",
      "24-hour power supply",
      "Individual Climate Control AC",
      "Workstation Desk",
      "Daily Housekeeping",
      "In-Room Dining Service",
    ],
    features: ["1 Guest • 1 Bath", "Free Wi-Fi", "24-Hour Power", "Work Desk"],
  },
  {
    id: "room-standard",
    slug: "standard-room",
    name: "Standard Room",
    tagline:
      "Warm, comfortable double-bed accommodation in central Ikeja.",
    description:
      "Our Standard Room accommodates 2 guests with a Double Bed and 1 en-suite bathroom, flat-screen TV, air conditioning, free Wi-Fi, and 24-hour front desk support.",
    pricePerNight: null,
    priceUsd: 0,
    capacity: { adults: 2, children: 0 },
    capacityLabel: "2 Guests • Double Bed • 1 Bath",
    bedType: "Double Bed • 1 Bath",
    sizeSqM: 25,
    isAvailable: true,
    isFeatured: false,
    category: "Standard",
    airportView: false,
    featuredImage: HOTEL_IMAGES.bedroom,
    images: [
      HOTEL_IMAGES.bedroom,
      HOTEL_IMAGE_FALLBACKS[HOTEL_IMAGES.bedroom],
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    ],
    amenities: [
      "2 Guests • Double Bed • 1 Bath",
      "Free Wi-Fi",
      "24-hour power supply",
      "En-suite Bathroom with Hot Shower",
      "Flat Screen TV",
      "Air Conditioning",
      "Dedicated On-Site Security",
    ],
    features: ["Double Bed", "1 Bath", "Free Wi-Fi", "24-Hour Power"],
  },
];

export const AMENITIES_LIST: Amenity[] = [
  {
    icon: "Coffee",
    title: "Daily Breakfast",
    description: "Start each day with fresh morning breakfast options served daily.",
    badge: "Daily",
  },
  {
    icon: "Car",
    title: "Free Parking",
    description: "Secure and convenient on-site parking available for all resident hotel guests.",
    badge: "Free",
  },
  {
    icon: "Plane",
    title: "Airport Shuttle on Request",
    description: "Airport shuttle on request (fee applies) for smooth transit connections.",
    badge: "Fee Applies",
  },
  {
    icon: "Clock",
    title: "24-Hour Front Desk",
    description: "Our front desk team is available around the clock to assist with check-in, bookings, and inquiries.",
    badge: "24 Hours",
  },
  {
    icon: "Sparkles",
    title: "Laundry & Dry-Cleaning",
    description: "Professional laundry and dry-cleaning service available to keep your wardrobe fresh.",
    badge: "Service",
  },
  {
    icon: "Wifi",
    title: "Free Wi-Fi",
    description: "Complimentary wireless internet access across all rooms and public areas.",
    badge: "Complimentary",
  },
  {
    icon: "Sun",
    title: "Rooftop Lounge & Bar",
    description:
      "Soft drinks, wines, and beverages in a relaxed rooftop setting overlooking the local airport and Ikeja train station area.",
    badge: "Rooftop Views",
  },
  {
    icon: "Building2",
    title: "Conference Centre",
    description: "Equipped meeting and event space accommodating up to 25 guests.",
    badge: "Up to 25 Guests",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Sample Menu - Nigerian Heritage
  {
    id: "menu-1",
    name: "Authentic Smoked Party Jollof & Grilled Chicken",
    category: "Nigerian Heritage",
    description: "Party jollof rice served with grilled chicken and fried plantains.",
    price: 9500,
    isChefSpecial: true,
    isSpicy: true,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "menu-4",
    name: "Traditional Egusi or Ogbono Soup",
    category: "Nigerian Heritage",
    description: "Traditional soup served hot with your choice of swallow.",
    price: 11500,
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "menu-7",
    name: "Native Seafood Okro Deluxe",
    category: "Nigerian Heritage",
    description: "Freshly prepared seafood okro served with eba or poundo.",
    price: 14500,
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
  },

  // Starters & Grills
  {
    id: "menu-2",
    name: "Lagos Fresh Catfish & Native Pepper Soup",
    category: "Starters & Grills",
    description: "Fresh catfish simmered in aromatic pepper soup herbs and spices.",
    price: 8500,
    isChefSpecial: true,
    isSpicy: true,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "menu-3",
    name: "Ikeja Charcoal Beef Suya Platter",
    category: "Starters & Grills",
    description: "Tender beef slices grilled over hot coals with traditional suya spice rub.",
    price: 7500,
    isSpicy: true,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "menu-8",
    name: "Spiced Peppered Goat Meat (Asun Platter)",
    category: "Starters & Grills",
    description: "Slow-roasted tender goat meat sautéed with peppers and red onions.",
    price: 8500,
    isChefSpecial: true,
    isSpicy: true,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
  },

  // Continental & Mains
  {
    id: "menu-9",
    name: "Grilled Jumbo Tiger Prawns with Garlic Butter",
    category: "Continental & Mains",
    description: "Char-grilled tiger prawns with garlic butter and steamed sides.",
    price: 15500,
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "menu-10",
    name: "Prime Beef Ribeye Steak with Herb Fries",
    category: "Continental & Mains",
    description: "Seared ribeye steak with herb potato fries and pepper sauce.",
    price: 16500,
    image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "menu-11",
    name: "Creamy Chicken & Mushroom Fettuccine Alfredo",
    category: "Continental & Mains",
    description: "Fettuccine pasta in rich cream sauce with chicken and mushrooms.",
    price: 11000,
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "menu-12",
    name: "Executive Triple-Decker Club Sandwich",
    category: "Continental & Mains",
    description: "Toasted bread layered with chicken, fried egg, cheese, and french fries.",
    price: 8500,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
  },

  // Breakfast
  {
    id: "menu-5",
    name: "Executive English & Nigerian Breakfast Platter",
    category: "Breakfast",
    description: "Eggs, sausages, baked beans, toast, or boiled yam with spiced eggs.",
    price: 6500,
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "menu-13",
    name: "Fresh Fluffy Buttermilk Pancakes & Fruit Medley",
    category: "Breakfast",
    description: "Golden buttermilk pancakes served with syrup and seasonal fresh fruit.",
    price: 5500,
    isVegetarian: true,
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80",
  },

  // Rooftop Bar & Cocktails
  {
    id: "menu-6",
    name: "Signature Lagos Chapman & Craft Mocktails",
    category: "Rooftop Bar & Cocktails",
    description: "Refreshing blend of citrus, bitters touch, cucumber ribbons, and grenadine.",
    price: 3500,
    isVegetarian: true,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "menu-14",
    name: "Ikeja Sunset Passion Fruit Mojito",
    category: "Rooftop Bar & Cocktails",
    description: "Fresh mint, lime wedges, passion fruit puree, and crushed ice.",
    price: 4500,
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  },

  // Desserts
  {
    id: "menu-15",
    name: "Warm Molten Belgian Chocolate Lava Cake",
    category: "Desserts",
    description: "Rich dark chocolate cake served with vanilla bean ice cream.",
    price: 4500,
    isVegetarian: true,
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "menu-16",
    name: "Fresh Tropical Lagos Fruit Platter",
    category: "Desserts",
    description: "Chilled slices of sweet local pineapple, watermelon, and pawpaw.",
    price: 3500,
    isVegetarian: true,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  }
];

export const REVIEWS_DATA: Review[] = [];

export const FAQS_DATA: FAQ[] = [
  {
    category: "Airport & Transit",
    question: "Where is Ikeja Airport View Hotel & Apartments located?",
    answer:
      "We are located at 6 Olaide Tomori Street, Ikeja, Lagos 101233 — approx. 1 km from the Local Airport and 3 km from Murtala Muhammed International Airport, close to Computer Village and Ikeja Train Station.",
  },
  {
    category: "Rooms & Booking",
    question: "How do I request a room booking?",
    answer:
      "You can easily submit a booking request through our website's 'Book a Room' form or message us directly on WhatsApp at +234 916 001 0007. Our team will promptly review your request and confirm room availability.",
  },
  {
    category: "Facilities & Security",
    question: "Is electricity power supply continuous?",
    answer:
      "Yes, we provide a 24-hour power supply to ensure continuous electricity, air conditioning, and Wi-Fi at all times.",
  },
  {
    category: "Payment & Check-in",
    question: "What are the check-in and check-out times?",
    answer:
      "Standard check-in is from 2:00 PM (WAT), and check-out is at 12:00 PM (WAT). We also accommodate flexible short stays, early check-ins, and late check-outs subject to room availability upon request.",
  },
  {
    category: "Facilities & Security",
    question: "Is there on-site parking and conference space?",
    answer:
      "Yes, our premises provide free on-site parking with dedicated 24-hour security personnel on duty, as well as a Conference Centre accommodating up to 25 guests.",
  },
];
