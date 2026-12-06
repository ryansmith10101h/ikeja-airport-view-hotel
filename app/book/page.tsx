"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import HotelImage from "@/components/HotelImage";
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
  MessageSquare,
  Building2
} from "lucide-react";
import { ROOMS_DATA, HOTEL_INFO } from "@/lib/data/hotel-data";
import { formatNaira, calculateNights, getWhatsAppLink } from "@/lib/utils";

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
  const [airportPickup, setAirportPickup] = useState(false);
  const [flightNumber, setFlightNumber] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const selectedRoom = ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[0];
  const totalNights = calculateNights(checkInDate, checkOutDate);
  const hasFixedRate = selectedRoom.pricePerNight !== null;
  const totalRoomAmount = (selectedRoom.pricePerNight ?? 0) * totalNights;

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
        throw new Error(data.error || "Unable to submit booking request. Please connect via WhatsApp.");
      }

      router.push(`/booking-confirmation?ref=${data.booking.referenceNumber}`);
    } catch (err: unknown) {
      setIsSubmitting(false);
      setErrorMessage(err instanceof Error ? err.message : "Failed to process booking request. Please call or WhatsApp our front desk.");
    }
  };

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Title */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-[#d4bc96] text-xs font-semibold">
          <Building2 className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Direct Reservation Request System</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
          Reserve Your Room or Apartment
        </h1>
        <p className="text-stone-300 text-sm">
          6 Olaide Tomori Street, Off Medical Road, Ikeja, Lagos • 24/7 Power • Central Location
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Form: Booking Request Fields */}
        <div className="lg:col-span-8 space-y-8">
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-sm flex items-start justify-between gap-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
              <a
                href={getWhatsAppLink(`Hello Ikeja Airport View Apartment Hotel, I would like to book the ${selectedRoom.name} from ${checkInDate} to ${checkOutDate}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 underline font-bold hover:text-white"
              >
                Send via WhatsApp
              </a>
            </div>
          )}

          {/* Step 1: Stay Dates & Guests */}
          <div className="bg-[#12161f]/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#C5A880] text-[#12161f] text-xs font-bold flex items-center justify-center">1</span>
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
                  className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] rounded-xl py-3 px-3.5 text-sm text-white outline-none"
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
                  className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] rounded-xl py-3 px-3.5 text-sm text-white outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Guests Count
                </label>
                <select
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] rounded-xl py-3 px-3.5 text-sm text-white outline-none appearance-none"
                >
                  <option value={1} className="bg-[#12161f]">1 Guest (Solo / Business)</option>
                  <option value={2} className="bg-[#12161f]">2 Guests</option>
                  <option value={3} className="bg-[#12161f]">3 Guests</option>
                  <option value={4} className="bg-[#12161f]">4+ Guests / Apartment</option>
                </select>
              </div>
            </div>

            <div className="text-xs text-[#d4bc96] flex items-center gap-2 pt-1">
              <Calendar className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Total Stay Duration: <strong>{totalNights} Night{totalNights > 1 ? "s" : ""}</strong></span>
            </div>
          </div>

          {/* Step 2: Choose Room Category */}
          <div className="bg-[#12161f]/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#C5A880] text-[#12161f] text-xs font-bold flex items-center justify-center">2</span>
              <span>Select Room or Apartment</span>
            </h2>

            <div className="space-y-3">
              {ROOMS_DATA.map((room) => {
                const isSelected = selectedRoomId === room.id;
                return (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${isSelected
                        ? "bg-[#1a202c] border-[#C5A880] ring-1 ring-[#C5A880] shadow-md"
                        : "bg-[#0e121a]/80 border-white/10 hover:border-white/20"
                      }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-[#0e121a]">
                        <HotelImage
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
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#C5A880]/20 text-[#d4bc96] border border-[#C5A880]/30">
                              Airport View
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-400">
                          {room.capacityLabel || `${room.bedType} • ${room.sizeSqM} m² • Max ${room.capacity.adults} Guests`}
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <div className="text-xs sm:text-sm font-bold text-[#d4bc96] font-serif">
                        {room.pricePerNight !== null ? formatNaira(room.pricePerNight) : "Rate on request"}
                      </div>
                      <div className="text-[10px] text-stone-400">
                        {room.pricePerNight !== null ? "/ night" : "Contact front desk"}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Guest Contact & Special Requests */}
          <div className="bg-[#12161f]/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#C5A880] text-[#12161f] text-xs font-bold flex items-center justify-center">3</span>
              <span>Guest Information &amp; Special Requests</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Guest Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Oluwaseun Adeyemi"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. oluwaseun@example.com"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  Phone / WhatsApp Number (for Booking Confirmation) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +234 916 001 0007"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none"
                />
              </div>
            </div>

            {/* Airport Transfer Option */}
            <div className="pt-4 border-t border-white/10 space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={airportPickup}
                  onChange={(e) => setAirportPickup(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#C5A880] rounded"
                />
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <span>Request Airport Shuttle Assistance</span>
                  </div>
                  <div className="text-xs text-stone-400">
                    Need airport transfer assistance from MMIA/MMA2? Let us know your flight details.
                  </div>
                </div>
              </label>

              {airportPickup && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#0e121a]/90 border border-white/10">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-stone-300">
                      Flight Number
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. P47120 / BA075"
                      value={flightNumber}
                      onChange={(e) => setFlightNumber(e.target.value)}
                      className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] rounded-xl py-2.5 px-3 text-xs text-white placeholder:text-stone-500 outline-none"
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
                      className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] rounded-xl py-2.5 px-3 text-xs text-white outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-300">
                  Special Requests / Dietary / Check-in Notes
                </label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="e.g. Quiet floor, late arrival time, kitchen utensils setup..."
                  className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] rounded-xl py-2.5 px-4 text-xs text-white placeholder:text-stone-500 outline-none resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Booking Request Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-[#12161f]/90 border border-[#C5A880]/30 rounded-3xl p-6 sm:p-7 shadow-xl space-y-6">
            <h3 className="font-serif text-xl font-bold text-white border-b border-white/10 pb-4">
              Booking Request Summary
            </h3>

            {/* Room Preview */}
            <div className="space-y-1.5">
              <div className="text-xs text-stone-400">Selected Room / Suite</div>
              <div className="text-base font-bold text-white">{selectedRoom.name}</div>
              <div className="text-xs text-[#d4bc96]">
                {hasFixedRate
                  ? `${formatNaira(selectedRoom.pricePerNight!)} × ${totalNights} Night${totalNights > 1 ? "s" : ""}`
                  : `Rate on request • ${totalNights} Night${totalNights > 1 ? "s" : ""}`}
              </div>
            </div>

            {/* Inclusions Breakdown */}
            <div className="space-y-2 pt-4 border-t border-white/10 text-xs text-stone-300">
              <div className="flex justify-between">
                <span>Room Charges ({totalNights} night{totalNights > 1 ? "s" : ""})</span>
                <span className="font-semibold text-white">
                  {hasFixedRate ? formatNaira(totalRoomAmount) : "Rate on request"}
                </span>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>24-Hour Power Supply &amp; Free Wi-Fi</span>
                <span className="font-semibold">Included</span>
              </div>
              <div className="flex justify-between">
                <span>Daily Housekeeping</span>
                <span className="font-semibold text-white">Included</span>
              </div>
            </div>

            {/* Total Estimated Price */}
            <div className="pt-4 border-t border-white/10 space-y-1">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-stone-200">
                  {hasFixedRate ? "Total Estimate" : "Rate Status"}
                </span>
                <span className="font-serif text-lg font-bold text-[#d4bc96]">
                  {hasFixedRate ? formatNaira(totalRoomAmount) : "Rate on request"}
                </span>
              </div>
              <div className="text-[11px] text-stone-400 text-right">
                {selectedRoom.capacityLabel || `${selectedRoom.capacity.adults} Guests`}
              </div>
            </div>

            {/* Transparent Request Policy */}
            <div className="p-3.5 rounded-xl bg-[#0e121a] border border-white/10 text-xs text-stone-300 space-y-1">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Prompt Verification</span>
              </div>
              <div>
                Our reservations team will review your request and confirm room availability immediately via WhatsApp or phone.
              </div>
            </div>

            {/* Submit Request CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-[#C5A880] to-[#b39164] hover:from-[#d4bc96] hover:to-[#c5a880] text-[#12161f] font-bold py-4 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Submitting Request...</span>
                </>
              ) : (
                <>
                  <span>SUBMIT BOOKING REQUEST</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* WhatsApp Quick Direct Inquiry */}
            <div className="pt-2 text-center">
              <a
                href={getWhatsAppLink(`Hello Ikeja Airport View Apartment Hotel, I would like to check availability for ${selectedRoom.name} from ${checkInDate} to ${checkOutDate}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Or Request via WhatsApp ({HOTEL_INFO.phone})</span>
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
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#C5A880] mb-2" />
        <p>Loading booking request form...</p>
      </div>
    }>
      <BookContent />
    </Suspense>
  );
}
