import { NextRequest, NextResponse } from "next/server";
import { createBooking, getBookings, updateBookingStatus } from "@/lib/data/store";
import { generateBookingReference, calculateNights } from "@/lib/utils";
import { ROOMS_DATA } from "@/lib/data/hotel-data";

export async function GET() {
  try {
    const bookings = await getBookings();
    return NextResponse.json({ success: true, bookings });
  } catch (err: unknown) {
    return NextResponse.json({ success: false, error: err instanceof Error ? err.message : "Failed to fetch bookings" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      roomId,
      guestName,
      guestEmail,
      guestPhone,
      checkInDate,
      checkOutDate,
      guestsCount,
      airportPickup,
      flightNumber,
      arrivalTime,
      specialRequests
    } = body;

    // Validation
    if (!roomId || !guestName || !guestEmail || !guestPhone || !checkInDate || !checkOutDate) {
      return NextResponse.json({ success: false, error: "Missing required fields." }, { status: 400 });
    }

    const room = ROOMS_DATA.find((r) => r.id === roomId) || ROOMS_DATA[0];
    const totalNights = calculateNights(checkInDate, checkOutDate);
    const nightlyRate = room.pricePerNight ?? 0;
    const roomPriceTotal = nightlyRate * totalNights;
    const totalAmount = roomPriceTotal;
    const referenceNumber = generateBookingReference();

    const newBooking = await createBooking({
      referenceNumber,
      roomId: room.id,
      roomName: room.name,
      guestName,
      guestEmail,
      guestPhone,
      checkInDate,
      checkOutDate,
      guestsCount: Number(guestsCount) || 1,
      totalNights,
      roomPriceTotal,
      airportPickup: Boolean(airportPickup),
      flightNumber: flightNumber || undefined,
      arrivalTime: arrivalTime || undefined,
      specialRequests: specialRequests || undefined,
      totalAmount,
      paymentStatus: "paid_on_arrival",
      bookingStatus: "confirmed",
    });

    return NextResponse.json({ success: true, booking: newBooking });
  } catch (err: unknown) {
    return NextResponse.json({ success: false, error: err instanceof Error ? err.message : "Failed to create booking" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { referenceNumber, status } = body;
    if (!referenceNumber || !status) {
      return NextResponse.json({ success: false, error: "Missing parameters" }, { status: 400 });
    }
    const updated = await updateBookingStatus(referenceNumber, status);
    return NextResponse.json({ success: updated });
  } catch (err: unknown) {
    return NextResponse.json({ success: false, error: err instanceof Error ? err.message : "Failed to update booking" }, { status: 500 });
  }
}
