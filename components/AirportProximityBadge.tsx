import React from "react";
import Link from "next/link";
import { Plane, Navigation, Clock, ShieldCheck, CheckCircle2, ArrowRight, Building2 } from "lucide-react";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export default function AirportProximityBadge() {
  const airportPoints = [
    {
      terminal: "MMA2 Domestic Terminal (Local Airport)",
      distance: "About 1 km",
      time: "Local Airport",
      service: "About 1 km from the local airport for fast domestic connections",
    },
    {
      terminal: "Murtala Muhammed International (MMIA)",
      distance: "About 3 km",
      time: "International Airport",
      service: "About 3 km from the international airport for overseas flights",
    },
    {
      terminal: "Computer Village",
      distance: "About 5 to 8 minutes' walk",
      time: "Walking Distance",
      service: "Immediate walking proximity off Medical Road to commercial centers",
    },
  ];

  return (
    <div className="w-full bg-[#12161f]/95 rounded-3xl p-6 sm:p-10 border border-[#C5A880]/30 shadow-2xl relative overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#C5A880]/5 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-[#C5A880]/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Proximity Summary */}
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-xs font-semibold text-[#d4bc96]">
            <Navigation className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Strategic Ikeja Central Location</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
            Seamless Airport &amp; City Connectivity
          </h3>

          <p className="text-sm text-stone-300 leading-relaxed">
            Positioned off Medical Road in Ikeja, our apartment hotel gives you the dual advantage of effortless airport transit and immediate access to Ikeja&apos;s leading commercial and business districts.
          </p>

          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-300">
              <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0" />
              <span>Airport shuttle on request (fee applies)</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-300">
              <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0" />
              <span>24-hour power supply &amp; free Wi-Fi</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-300">
              <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0" />
              <span>Flexible check-in &amp; day-use rest options for transit guests</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href="/airport-transit"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C5A880] to-[#b39164] hover:from-[#d4bc96] hover:to-[#c5a880] text-[#12161f] font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all hover:scale-105"
            >
              <span>Transit &amp; Shuttle Information</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={getWhatsAppLink("Hello Ikeja Airport View, I would like to inquire about airport transfer assistance.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-stone-200 border border-white/10 px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-colors"
            >
              <span>WhatsApp Inquiries</span>
            </a>
          </div>
        </div>

        {/* Right Column: Terminal Proximity Cards */}
        <div className="lg:col-span-7 space-y-3">
          {airportPoints.map((point, index) => (
            <div
              key={index}
              className="p-4 sm:p-5 rounded-2xl bg-[#0e121a]/80 border border-white/10 hover:border-[#C5A880]/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Plane className="w-4 h-4 text-[#C5A880] shrink-0" />
                  <span>{point.terminal}</span>
                </div>
                <p className="text-xs text-stone-400">
                  {point.service}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                <div className="text-right">
                  <div className="text-sm font-bold text-[#d4bc96] font-serif">{point.time}</div>
                  <div className="text-[10px] text-stone-400">{point.distance}</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#1a202c] border border-white/10 flex items-center justify-center text-[#C5A880]">
                  <Clock className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
