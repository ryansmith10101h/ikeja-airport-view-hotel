import React from "react";
import { Metadata } from "next";
import RoomCard from "@/components/RoomCard";
import BookingWidget from "@/components/BookingWidget";
import { ROOMS_DATA } from "@/lib/data/hotel-data";
import { Plane, ShieldCheck, Zap, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Rooms & Suites | Ikeja Airport View Hotel",
  description:
    "Explore our soundproof luxury rooms and suites near Lagos MMIA Airport. Deluxe Runway View, Executive Business Suite, 2-Bedroom Penthouse, and Transit Day-Rooms.",
};

export default function RoomsPage() {
  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Page Header */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-brand-400" />
          <span>Acoustic Soundproofing &amp; Runway Views</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Luxury Rooms &amp; Suites
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Every room is engineered with double-glazed acoustic soundproof insulation, 24/7 uninterrupted power, high-speed fibre internet, and complimentary airport chauffeur transfers.
        </p>

        {/* Quick Search Widget */}
        <div className="pt-6 max-w-5xl mx-auto">
          <BookingWidget />
        </div>
      </section>

      {/* Rooms Directory Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {ROOMS_DATA.map((room, idx) => (
            <RoomCard key={room.id} room={room} priority={idx < 2} />
          ))}
        </div>
      </section>

      {/* Value Inclusions Footer Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy-900/60 border border-white/10 rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2 text-brand-400 font-bold text-sm">
              <Plane className="w-4 h-4" />
              <span>Complimentary Airport Chauffeur</span>
            </div>
            <p className="text-xs text-stone-400">
              Free pickup &amp; drop-off to MMIA &amp; MMA2 for all direct website bookings.
            </p>
          </div>

          <div className="space-y-1 sm:border-x sm:border-white/10 sm:px-4">
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-sm">
              <Zap className="w-4 h-4" />
              <span>24/7 Redundant Clean Power</span>
            </div>
            <p className="text-xs text-stone-400">
              Zero blackouts guaranteed with multi-generator &amp; solar grid synchronizers.
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2 text-blue-400 font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>Best Rate Guarantee</span>
            </div>
            <p className="text-xs text-stone-400">
              No hidden service charges. Pay online or comfortably at the front desk upon arrival.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
