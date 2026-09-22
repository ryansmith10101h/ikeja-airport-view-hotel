"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { 
  Calendar, 
  Users, 
  Plane, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ArrowRight,
  Sparkles,
  Phone,
  MessageSquare
} from "lucide-react";
import { ROOMS_DATA, HOTEL_INFO } from "@/lib/data/hotel-data";
import { formatNaira, formatUSD, calculateNights, getWhatsAppLink } from "@/lib/utils";

function BookContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const queryRoomId = searchParams.get("roomId");
  const queryCheckIn = searchParams.get("checkIn");
  const queryCheckOut = searchParams.get("checkOut");
  const queryGuests = searchParams.get("guests");

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(dayAfter.getDate() + 2);

  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    queryRoomId || ROOMS_DATA[0].id
  );
  const [checkInDate, setCheckInDate] = useState<string>(
    queryCheckIn || tomorrow.toISOString().split("T")[0]
  );
  const [checkOutDate, setCheckOutDate] = useState<string>(
    queryCheckOut || dayAfter.toISOString().split("T")[0]
  );
  const [guestsCount, setGuestsCount] = useState<number>(
    Number(queryGuests) || 2
  );

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [airportPickup, setAirportPickup] = useState(true);
  const [flightNumber, setFlightNumber] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const selectedRoom = ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[0];
  const totalNights = calculateNights(checkInDate, checkOutDate);
  const totalRoomAmount = selectedRoom.pricePerNight * totalNights;
  const totalAmountUsd = selectedRoom.priceUsd * totalNights;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomId: selectedRoom.id,
          guestName,
          guestEmail,
          guestPhone,
          checkInDate,
          checkOutDate,
          guestsCount,
          airportPickup,
          flightNumber,
          arrivalTime,
          specialRequests,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Reservation failed. Please try WhatsApp.");
      }

      // Redirect to confirmation screen
      router.push(`/booking-confirmation?ref=${data.booking.referenceNumber}`);
    } catch (err: unknown) {
      setIsSubmitting(false);
      setErrorMessage(err instanceof Error ? err.message : "Failed to process booking. Please contact front desk.");
    }
  };

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Page Title */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-brand-400" />
          <span>Official Direct Reservation Engine</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
          Book Your Stay at Ikeja Airport View
        </h1>
        <p className="text-stone-300 text-sm">
          Guaranteed Best Rate • Free Airport Chauffeur Shuttle • Pay on Arrival or Online
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Form: Booking Options & Guest Information */}
        <div className="lg:col-span-8 space-y-8">
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-sm flex items-start justify-between gap-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
              <a
                href={getWhatsAppLink(`Hello Ikeja Airport View, I would like to book a room: ${selectedRoom.name} from ${checkInDate} to ${checkOutDate}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 underline font-bold hover:text-white"
              >
                Book on WhatsApp
              </a>
            </div>
          )}

          {/* Step 1: Stay Dates & Guests */}
          <div className="bg-navy-900/70 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-brand-500 text-navy-950 text-xs font-bold flex items-center justify-center">1</span>
              <span>Select Stay Dates &amp; Guests</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Check-In Date *
                </label>
                <input
                  type="date"
                  required
                  value={checkInDate}
                  min={today.toISOString().split("T")[0]}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 rounded-xl py-3 px-3.5 text-sm text-white outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Check-Out Date *
                </label>
                <input
                  type="date"
                  required
                  value={checkOutDate}
                  min={checkInDate || today.toISOString().split("T")[0]}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 rounded-xl py-3 px-3.5 text-sm text-white outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Guests Count
                </label>
                <select
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 rounded-xl py-3 px-3.5 text-sm text-white outline-none appearance-none"
                >
                  <option value={1} className="bg-navy-900">1 Guest (Solo / Transit)</option>
                  <option value={2} className="bg-navy-900">2 Guests</option>
                  <option value={3} className="bg-navy-900">3 Guests</option>
                  <option value={4} className="bg-navy-900">4 Guests (Family Penthouse)</option>
                </select>
              </div>
            </div>

            <div className="text-xs text-brand-300 flex items-center gap-2 pt-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Total Stay Duration: <strong>{totalNights} Night{totalNights > 1 ? "s" : ""}</strong></span>
            </div>
          </div>

          {/* Step 2: Choose Room Category */}
          <div className="bg-navy-900/70 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-brand-500 text-navy-950 text-xs font-bold flex items-center justify-center">2</span>
              <span>Select Your Room or Suite</span>
            </h2>

            <div className="space-y-3">
              {ROOMS_DATA.map((room) => {
                const isSelected = selectedRoomId === room.id;
                return (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                      isSelected
                        ? "bg-navy-800 border-brand-400 ring-1 ring-brand-400 shadow-glow"
                        : "bg-navy-950/60 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-navy-950">
                        <Image
                          src={room.featuredImage}
                          alt={room.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm sm:text-base font-bold text-white">
                            {room.name}
                          </h3>
                          {room.airportView && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
                              Runway View
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-400">
                          {room.bedType} • {room.sizeSqM} m² • Max {room.capacity.adults} Guests
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <div className="text-sm sm:text-base font-bold text-brand-400 font-serif">
                        {formatNaira(room.pricePerNight)}
                      </div>
                      <div className="text-[10px] text-stone-400">/ night (~${room.priceUsd})</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Guest Contact & Airport Pickup Details */}
          <div className="bg-navy-900/70 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-brand-500 text-navy-950 text-xs font-bold flex items-center justify-center">3</span>
              <span>Guest Details &amp; Airport Chauffeur</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Engr. Babatunde Adeleke"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Email Address (for Booking Voucher) *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. babatunde@example.com"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Phone / WhatsApp Number (for Pickup Driver Coordination) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +234 802 345 6789"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none"
                />
              </div>
            </div>

            {/* Airport Chauffeur Toggle & Flight Details */}
            <div className="pt-4 border-t border-white/10 space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={airportPickup}
                  onChange={(e) => setAirportPickup(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-brand-500 rounded"
                />
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <span>Include Free Airport Chauffeur Shuttle Pickup</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                      Complimentary (₦0)
                    </span>
                  </div>
                  <div className="text-xs text-stone-400">
                    Our chauffeur will be stationed at MMIA/MMA2 arrivals holding a personalized name sign.
                  </div>
                </div>
              </label>

              {airportPickup && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-navy-950/70 border border-white/10">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-stone-300">
                      Flight Number (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. BA075 / Air Peace P47120"
                      value={flightNumber}
                      onChange={(e) => setFlightNumber(e.target.value)}
                      className="w-full bg-navy-900 border border-white/15 focus:border-brand-400 rounded-xl py-2.5 px-3 text-xs text-white placeholder:text-stone-500 outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-stone-300">
                      Estimated Arrival Time
                    </label>
                    <input
                      type="time"
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      className="w-full bg-navy-900 border border-white/15 focus:border-brand-400 rounded-xl py-2.5 px-3 text-xs text-white outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-300">
                  Special Requests / Dietary / Late Arrival Notes
                </label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="e.g. High floor runway view, feather pillows, late check-in at 11:30 PM..."
                  className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 rounded-xl py-2.5 px-4 text-xs text-white placeholder:text-stone-500 outline-none resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Order Summary & Instant Checkout */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-navy-900/90 border border-brand-500/30 rounded-3xl p-6 sm:p-7 shadow-luxury-dark space-y-6">
            <h3 className="font-serif text-xl font-bold text-white border-b border-white/10 pb-4">
              Reservation Summary
            </h3>

            {/* Room Preview */}
            <div className="space-y-2">
              <div className="text-xs text-stone-400">Selected Accommodation</div>
              <div className="text-base font-bold text-white">{selectedRoom.name}</div>
              <div className="text-xs text-brand-400 font-medium">
                {formatNaira(selectedRoom.pricePerNight)} &times; {totalNights} Night{totalNights > 1 ? "s" : ""}
              </div>
            </div>

            {/* Inclusions Breakdown */}
            <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-stone-300">
              <div className="flex justify-between">
                <span>Room Charges ({totalNights} night{totalNights > 1 ? "s" : ""})</span>
                <span className="font-semibold text-white">{formatNaira(totalRoomAmount)}</span>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>Airport Chauffeur Shuttle</span>
                <span className="font-semibold">FREE (₦0)</span>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>24/7 Redundant Power &amp; WiFi</span>
                <span className="font-semibold">Included</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes &amp; Service Charge</span>
                <span className="font-semibold text-white">Included</span>
              </div>
            </div>

            {/* Total Price Box */}
            <div className="pt-4 border-t border-white/10 space-y-1">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-stone-200">Total Payable</span>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-brand-400">
                  {formatNaira(totalRoomAmount)}
                </span>
              </div>
              <div className="text-[11px] text-stone-400 text-right">
                Approx. {formatUSD(totalAmountUsd)} USD
              </div>
            </div>

            {/* Payment Method Option */}
            <div className="p-3.5 rounded-xl bg-navy-950/70 border border-white/10 text-xs text-stone-300 space-y-1">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Flexible Payment Policy</span>
              </div>
              <div>
                Pay conveniently on arrival at the front desk (POS/Cash/Transfer) or via bank transfer.
              </div>
            </div>

            {/* Confirm Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-navy-950 font-bold py-4 rounded-xl text-base shadow-glow transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Confirming Reservation...</span>
                </>
              ) : (
                <>
                  <span>Confirm Reservation</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Quick WhatsApp Assistance */}
            <div className="pt-2 text-center">
              <a
                href={getWhatsAppLink(`Hello Ikeja Airport View, I need help completing my reservation for ${selectedRoom.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Need help? Chat with Reservations</span>
              </a>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 pb-20 text-center text-stone-400">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-brand-400 mb-2" />
        <p>Loading reservation engine...</p>
      </div>
    }>
      <BookContent />
    </Suspense>
  );
}
