import React from "react";
import { Metadata } from "next";
import RoomCard from "@/components/RoomCard";
import BookingWidget from "@/components/BookingWidget";
import { ROOMS_DATA } from "@/lib/data/hotel-data";
import { Plane, ShieldCheck, Zap, Sparkles, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Rooms & Apartments | Ikeja Airport View Apartment Hotel",
  description:
    "Explore our comfortable rooms and serviced apartments in Ikeja, Lagos. Standard Room, Deluxe Room, Airport View Room, and Executive Serviced Apartment / Loft.",
};

export default function RoomsPage() {
  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Page Header */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-[#d4bc96] text-xs font-semibold">
          <Building2 className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Ikeja Central Living • Convenient Airport Access</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Rooms &amp; Serviced Apartments
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Every room is appointed with comfortable bedding, 24/7 uninterrupted power, high-speed fibre internet, sound insulation, and dedicated on-site security.
        </p>

        {/* Quick Search Widget */}
        <div className="pt-6 max-w-5xl mx-auto">
          <BookingWidget />
        </div>
      </section>

      {/* Rooms Directory Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ROOMS_DATA.map((room, idx) => (
            <RoomCard key={room.id} room={room} priority={idx < 2} />
          ))}
        </div>
      </section>

      {/* Value Inclusions Footer Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#12161f]/80 border border-white/10 rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center shadow-lg">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2 text-[#C5A880] font-bold text-sm">
              <Plane className="w-4 h-4" />
              <span>Airport &amp; Ikeja Proximity</span>
            </div>
            <p className="text-xs text-stone-400">
              Quick access to MMIA/MMA2 airport terminals, Computer Village, and Ikeja GRA.
            </p>
          </div>

          <div className="space-y-1 sm:border-x sm:border-white/10 sm:px-4">
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-sm">
              <Zap className="w-4 h-4" />
              <span>24/7 Guaranteed Power</span>
            </div>
            <p className="text-xs text-stone-400">
              Constant clean electricity with heavy industrial generator backup.
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2 text-blue-400 font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>Direct Booking Support</span>
            </div>
            <p className="text-xs text-stone-400">
              Personalized customer service and prompt request confirmation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
