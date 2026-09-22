import React from "react";
import Link from "next/link";
import { Plane, Navigation, Clock, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export default function AirportProximityBadge() {
  const airportPoints = [
    {
      terminal: "Murtala Muhammed International (MMIA Terminal 1 & 2)",
      distance: "1.8 km",
      time: "3 Minutes",
      service: "Complimentary Dedicated Chauffeur Pickup & Dropoff",
    },
    {
      terminal: "MMA2 Domestic Terminal (Air Peace, Ibom Air, ValueJet)",
      distance: "2.2 km",
      time: "4 Minutes",
      service: "Express Flight Connection Chauffeur Shuttle",
    },
    {
      terminal: "Ikeja GRA & Maryland Business District",
      distance: "3.5 km",
      time: "6 Minutes",
      service: "Central Access to Lagos Commercial Hubs",
    },
  ];

  return (
    <div className="w-full bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 rounded-3xl p-6 sm:p-10 border border-brand-500/20 shadow-luxury-dark relative overflow-hidden">
      {/* Background Subtle Radar / Grid Motif */}
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-brand-500/5 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Proximity Summary */}
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-xs font-semibold text-brand-300">
            <Navigation className="w-3.5 h-3.5 text-brand-400" />
            <span>Strategic Aviation Location</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
            Never Risk Lagos Airport Traffic Again
          </h3>

          <p className="text-sm text-stone-300 leading-relaxed">
            Positioned directly along the Airport Road corridor in Ikeja, our guests effortlessly bypass mainland gridlock with our 24/7 on-demand chauffeur airport transfers.
          </p>

          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-300">
              <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
              <span>Chauffeur waiting at arrivals with your name plaque</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-300">
              <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
              <span>Air-conditioned luxury vehicles with luggage assistance</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-300">
              <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
              <span>Free for all booked guests staying with us</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href="/airport-transit"
              className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-400 text-navy-950 font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-glow transition-all"
            >
              <span>Learn About Shuttle Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={getWhatsAppLink("Hello, I need to schedule an airport pickup for my upcoming flight to Lagos.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-stone-200 border border-white/10 px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-colors"
            >
              <span>Book Shuttle on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Column: Terminal Proximity Cards */}
        <div className="lg:col-span-7 space-y-3">
          {airportPoints.map((point, index) => (
            <div
              key={index}
              className="p-4 sm:p-5 rounded-2xl bg-navy-900/80 border border-white/10 hover:border-brand-400/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Plane className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>{point.terminal}</span>
                </div>
                <p className="text-xs text-stone-400">
                  {point.service}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                <div className="text-right">
                  <div className="text-sm font-bold text-brand-400 font-serif">{point.time}</div>
                  <div className="text-[10px] text-stone-400">{point.distance} away</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-navy-950 border border-white/10 flex items-center justify-center text-brand-400">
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
