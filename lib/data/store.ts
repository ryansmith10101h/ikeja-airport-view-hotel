import { Room, Booking, Enquiry, MenuItem, Review } from '../types';
import { ROOMS_DATA, MENU_ITEMS, REVIEWS_DATA } from './hotel-data';
import { createAdminClient } from '../supabase/admin';

// In-memory runtime cache for server/mock persistence
let localBookings: Booking[] = [
  {
    id: "bkg-101",
    referenceNumber: "IAV-2026-7841",
    roomId: "room-deluxe-runway-view",
    roomName: "Deluxe Runway View Room",
    guestName: "Olumide Bakare",
    guestEmail: "olumide.b@example.com",
    guestPhone: "+2348031234567",
    checkInDate: "2026-09-24",
    checkOutDate: "2026-09-26",
    guestsCount: 2,
    totalNights: 2,
    roomPriceTotal: 190000,
    airportPickup: true,
    flightNumber: "BA075",
    arrivalTime: "18:45",
    specialRequests: "Late check-in requested, please ensure airport chauffeur is stationed at Terminal 1.",
    totalAmount: 190000,
    paymentStatus: "paid_on_arrival",
    bookingStatus: "confirmed",
    createdAt: new Date().toISOString(),
  },
  {
    id: "bkg-102",
    referenceNumber: "IAV-2026-9214",
    roomId: "room-executive-business-suite",
    roomName: "Executive Business Suite",
    guestName: "Sarah Jenkins",
    guestEmail: "sarah.jenkins@energycorp.com",
    guestPhone: "+447700900123",
    checkInDate: "2026-09-28",
    checkOutDate: "2026-10-02",
    guestsCount: 1,
    totalNights: 4,
    roomPriceTotal: 580000,
    airportPickup: true,
    flightNumber: "AF514",
    arrivalTime: "20:10",
    specialRequests: "Quiet room with high floor runway view.",
    totalAmount: 580000,
    paymentStatus: "pending",
    bookingStatus: "pending",
    createdAt: new Date().toISOString(),
  }
];

let localEnquiries: Enquiry[] = [
  {
    id: "enq-201",
    name: "Dr. Kalu Okonkwo",
    email: "kalu.o@healthpartners.ng",
    phone: "+2348029988776",
    subject: "Executive Boardroom Booking for 15 Delegates",
    message: "We need an executive boardroom with projector and buffet lunch on October 15th for an all-day leadership retreat.",
    serviceType: "events_banquet",
    status: "new",
    createdAt: new Date().toISOString(),
  }
];

let localRooms: Room[] = [...ROOMS_DATA];
let localMenuItems: MenuItem[] = [...MENU_ITEMS];

export async function getRooms(): Promise<Room[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.from('rooms').select('*');
    if (!error && data && data.length > 0) {
      return data as Room[];
    }
  } catch {
    // Fallback to local
  }
  return localRooms;
}

export async function getRoomBySlug(slug: string): Promise<Room | null> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.from('rooms').select('*').eq('slug', slug).single();
    if (!error && data) {
      return data as Room;
    }
  } catch {
    // Fallback to local
  }
  return localRooms.find(r => r.slug === slug) || null;
}

export async function getBookings(): Promise<Booking[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.from('bookings').select('*').order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      return data as Booking[];
    }
  } catch {
    // Fallback to local
  }
  return localBookings;
}

export async function createBooking(bookingData: Omit<Booking, 'id' | 'createdAt'>): Promise<Booking> {
  const newBooking: Booking = {
    ...bookingData,
    id: `bkg-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.from('bookings').insert([newBooking]).select().single();
    if (!error && data) {
      localBookings.unshift(data as Booking);
      return data as Booking;
    }
  } catch {
    // Store in local
  }

  localBookings.unshift(newBooking);
  return newBooking;
}

export async function updateBookingStatus(referenceNumber: string, status: Booking['bookingStatus']): Promise<boolean> {
  try {
    const supabase = createAdminClient();
    await supabase.from('bookings').update({ booking_status: status }).eq('reference_number', referenceNumber);
  } catch {
    // local fallback
  }

  const index = localBookings.findIndex(b => b.referenceNumber === referenceNumber);
  if (index !== -1) {
    localBookings[index].bookingStatus = status;
    return true;
  }
  return false;
}

export async function getEnquiries(): Promise<Enquiry[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      return data as Enquiry[];
    }
  } catch {
    // local fallback
  }
  return localEnquiries;
}

export async function createEnquiry(enquiryData: Omit<Enquiry, 'id' | 'createdAt' | 'status'>): Promise<Enquiry> {
  const newEnquiry: Enquiry = {
    ...enquiryData,
    id: `enq-${Date.now()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.from('enquiries').insert([newEnquiry]).select().single();
    if (!error && data) {
      localEnquiries.unshift(data as Enquiry);
      return data as Enquiry;
    }
  } catch {
    // Store in local
  }

  localEnquiries.unshift(newEnquiry);
  return newEnquiry;
}

export async function getMenuItems(): Promise<MenuItem[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.from('menu_items').select('*');
    if (!error && data && data.length > 0) {
      return data as MenuItem[];
    }
  } catch {
    // local fallback
  }
  return localMenuItems;
}

export async function getReviews(): Promise<Review[]> {
  return REVIEWS_DATA;
}
