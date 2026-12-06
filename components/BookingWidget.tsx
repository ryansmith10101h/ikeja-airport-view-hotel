"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Users, BedDouble, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export default function BookingWidget() {
  const router = useRouter();

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(dayAfter.getDate() + 2);

  const [checkIn, setCheckIn] = useState(tomorrow.toISOString().split("T")[0]);
  const [checkOut, setCheckOut] = useState(dayAfter.toISOString().split("T")[0]);
  const [guests, setGuests] = useState("2");
  const [roomType, setRoomType] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams({
      checkIn,
      checkOut,
      guests,
      roomType,
    });
    router.push(`/book?${query.toString()}`);
  };

  return (
    <div className="w-full bg-[#12161f]/95 backdrop-blur-xl border border-[#C5A880]/30 rounded-2xl p-4 sm:p-6 shadow-2xl text-white relative z-20">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10 text-xs">
        <div className="flex items-center gap-2 text-[#d4bc96] font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Central Ikeja Location • Direct Booking Support</span>
        </div>
        <div className="flex items-center gap-1.5 text-stone-300 text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Direct Booking Request</span>
        </div>
      </div>

      <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-end">
        {/* Check-In */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider">
            Check-In
          </label>
          <input
            type="date"
            value={checkIn}
            min={today.toISOString().split("T")[0]}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-white transition-all outline-none"
            required
          />
        </div>

        {/* Check-Out */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider">
            Check-Out
          </label>
          <input
            type="date"
            value={checkOut}
            min={checkIn || today.toISOString().split("T")[0]}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-white transition-all outline-none"
            required
          />
        </div>

        {/* Guests */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider">
            Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-white transition-all outline-none appearance-none"
          >
            <option value="1" className="bg-[#12161f]">1 Guest (Solo / Business)</option>
            <option value="2" className="bg-[#12161f]">2 Guests</option>
            <option value="3" className="bg-[#12161f]">3 Guests</option>
            <option value="4" className="bg-[#12161f]">4+ Guests / Apartment</option>
          </select>
        </div>

        {/* Room Type */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider">
            Room Type
          </label>
          <select
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
            className="w-full bg-[#1a202c] border border-white/15 focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-white transition-all outline-none appearance-none"
          >
            <option value="all" className="bg-[#12161f]">All Rooms &amp; Apartments</option>
            <option value="Apartment" className="bg-[#12161f]">Apartment (₦95,000)</option>
            <option value="Airport View" className="bg-[#12161f]">Airport View Room (₦85,000)</option>
            <option value="Dulux" className="bg-[#12161f]">Dulux Room (₦70,000)</option>
            <option value="Standard" className="bg-[#12161f]">Standard Room</option>
          </select>
        </div>

        {/* Submit */}
        <div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#C5A880] to-[#b39164] hover:from-[#d4bc96] hover:to-[#c5a880] text-[#12161f] font-bold py-3 px-4 rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 group hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>BOOK A ROOM</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </form>
    </div>
  );
}
