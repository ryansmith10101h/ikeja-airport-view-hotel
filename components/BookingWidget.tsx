"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Users, BedDouble, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export default function BookingWidget() {
  const router = useRouter();

  // Tomorrow as default check-in, day after as check-out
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
    <div className="w-full bg-navy-900/90 backdrop-blur-xl border border-brand-500/30 rounded-2xl p-4 sm:p-6 shadow-luxury-dark text-white relative z-20">
      {/* Top Banner Tag */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10 text-xs">
        <div className="flex items-center gap-2 text-brand-400 font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Direct Booking Privilege: Free Airport Chauffeur Shuttle</span>
        </div>
        <div className="flex items-center gap-1.5 text-stone-300">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Best Rate Guarantee (No Hidden Fees)</span>
        </div>
      </div>

      <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-end">
        {/* Check-In Date */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider">
            Check-In
          </label>
          <div className="relative">
            <input
              type="date"
              value={checkIn}
              min={today.toISOString().split("T")[0]}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl py-2.5 px-3.5 text-sm text-white transition-all outline-none"
              required
            />
          </div>
        </div>

        {/* Check-Out Date */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider">
            Check-Out
          </label>
          <div className="relative">
            <input
              type="date"
              value={checkOut}
              min={checkIn || today.toISOString().split("T")[0]}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl py-2.5 px-3.5 text-sm text-white transition-all outline-none"
              required
            />
          </div>
        </div>

        {/* Guests */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider">
            Guests
          </label>
          <div className="relative">
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl py-2.5 px-3.5 text-sm text-white transition-all outline-none appearance-none"
            >
              <option value="1" className="bg-navy-900 text-white">1 Adult (Solo/Transit)</option>
              <option value="2" className="bg-navy-900 text-white">2 Adults</option>
              <option value="3" className="bg-navy-900 text-white">3 Guests</option>
              <option value="4" className="bg-navy-900 text-white">4+ Guests / Family Penthouse</option>
            </select>
          </div>
        </div>

        {/* Room Category */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider">
            Suite Category
          </label>
          <div className="relative">
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl py-2.5 px-3.5 text-sm text-white transition-all outline-none appearance-none"
            >
              <option value="all" className="bg-navy-900 text-white">All Rooms &amp; Suites</option>
              <option value="Deluxe" className="bg-navy-900 text-white">Deluxe Runway View</option>
              <option value="Executive" className="bg-navy-900 text-white">Executive Business Suite</option>
              <option value="Apartment" className="bg-navy-900 text-white">2-Bedroom Penthouse</option>
              <option value="Transit" className="bg-navy-900 text-white">Transit Day-Room</option>
            </select>
          </div>
        </div>

        {/* Submit CTA */}
        <div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-navy-950 font-bold py-3 px-4 rounded-xl text-sm shadow-glow transition-all flex items-center justify-center gap-2 group hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Check Availability</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </form>
    </div>
  );
}
