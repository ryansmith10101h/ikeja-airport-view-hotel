import { Room, Booking, Enquiry, MenuItem, Review } from '../types';
import { ROOMS_DATA, MENU_ITEMS, REVIEWS_DATA } from './hotel-data';
import { createAdminClient } from '../supabase/admin';

// In-memory runtime cache for server/mock persistence
let localBookings: Booking[] = [
  {
    id: "bkg-101",
    referenceNumber: "IAV-2026-7841",
    roomId: "room-airport-view",
    roomName: "Airport View Room",
    guestName: "Olumide Bakare",
    guestEmail: "olumide.b@example.com",
    guestPhone: "+2348031234567",
    checkInDate: "2026-09-28",
    checkOutDate: "2026-09-30",
    guestsCount: 2,
    totalNights: 2,
    roomPriceTotal: 190000,
    airportPickup: true,
    flightNumber: "BA075",
    arrivalTime: "18:45",
    specialRequests: "Late check-in requested, please ensure front desk coordinates arrival from MMIA Terminal 1.",
    totalAmount: 190000,
    paymentStatus: "paid_on_arrival",
    bookingStatus: "confirmed",
    createdAt: new Date().toISOString(),
  },
  {
    id: "bkg-102",
    referenceNumber: "IAV-2026-9214",
    roomId: "room-serviced-apartment",
    roomName: "Executive Serviced Apartment / Loft",
    guestName: "Sarah Jenkins",
    guestEmail: "sarah.jenkins@energycorp.com",
    guestPhone: "+447700900123",
    checkInDate: "2026-10-01",
    checkOutDate: "2026-10-05",
    guestsCount: 2,
    totalNights: 4,
    roomPriceTotal: 560000,
    airportPickup: true,
    flightNumber: "AF514",
    arrivalTime: "20:10",
    specialRequests: "Quiet floor with kitchenette and extra towels.",
    totalAmount: 560000,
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
    subject: "Executive Meeting Room for 12 Delegates",
    message: "We need an executive meeting room with presentation screen and lunch catering on October 15th for an all-day team session.",
    serviceType: "events_banquet",
    status: "new",
    createdAt: new Date().toISOString(),
  }
];

let localRooms: Room[] = [...ROOMS_DATA];
let localMenuItems: MenuItem[] = [...MENU_ITEMS];

// Helper to map DB row to Booking
function mapDbBooking(row: Record<string, unknown>): Booking {
  return {
    id: String(row.id || ""),
    referenceNumber: String(row.reference_number || row.referenceNumber || ""),
    roomId: String(row.room_id || row.roomId || ""),
    roomName: String(row.room_name || row.roomName || ""),
    guestName: String(row.guest_name || row.guestName || ""),
    guestEmail: String(row.guest_email || row.guestEmail || ""),
    guestPhone: String(row.guest_phone || row.guestPhone || ""),
    checkInDate: String(row.check_in_date || row.checkInDate || ""),
    checkOutDate: String(row.check_out_date || row.checkOutDate || ""),
    guestsCount: Number(row.guests_count || row.guestsCount || 1),
    totalNights: Number(row.total_nights || row.totalNights || 1),
    roomPriceTotal: Number(row.room_price_total || row.roomPriceTotal || 0),
    airportPickup: Boolean(row.airport_pickup ?? row.airportPickup),
    flightNumber: row.flight_number ? String(row.flight_number) : undefined,
    arrivalTime: row.arrival_time ? String(row.arrival_time) : undefined,
    specialRequests: row.special_requests ? String(row.special_requests) : undefined,
    totalAmount: Number(row.total_amount || row.totalAmount || 0),
    paymentStatus: (row.payment_status || row.paymentStatus || "pending") as Booking["paymentStatus"],
    bookingStatus: (row.booking_status || row.bookingStatus || "pending") as Booking["bookingStatus"],
    createdAt: String(row.created_at || row.createdAt || new Date().toISOString()),
  };
}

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
      return data.map(mapDbBooking);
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
    const dbPayload = {
      reference_number: newBooking.referenceNumber,
      room_id: newBooking.roomId,
      room_name: newBooking.roomName,
      guest_name: newBooking.guestName,
      guest_email: newBooking.guestEmail,
      guest_phone: newBooking.guestPhone,
      check_in_date: newBooking.checkInDate,
      check_out_date: newBooking.checkOutDate,
      guests_count: newBooking.guestsCount,
      total_nights: newBooking.totalNights,
      room_price_total: newBooking.roomPriceTotal,
      airport_pickup: newBooking.airportPickup,
      flight_number: newBooking.flightNumber || null,
      arrival_time: newBooking.arrivalTime || null,
      special_requests: newBooking.specialRequests || null,
      total_amount: newBooking.totalAmount,
      payment_status: newBooking.paymentStatus,
      booking_status: newBooking.bookingStatus,
    };
    const { data, error } = await supabase.from('bookings').insert([dbPayload]).select().single();
    if (!error && data) {
      const mapped = mapDbBooking(data);
      localBookings.unshift(mapped);
      return mapped;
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
    const dbPayload = {
      name: newEnquiry.name,
      email: newEnquiry.email,
      phone: newEnquiry.phone,
      subject: newEnquiry.subject,
      message: newEnquiry.message,
      service_type: newEnquiry.serviceType,
      status: newEnquiry.status,
    };
    const { data, error } = await supabase.from('enquiries').insert([dbPayload]).select().single();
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
