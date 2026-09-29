import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { Plane, Clock, ShieldCheck, Zap, Wifi, CheckCircle2, Phone, MessageSquare, ArrowRight, Building2 } from "lucide-react";
import AirportProximityBadge from "@/components/AirportProximityBadge";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Airport Proximity & Transit Comfort | Ikeja Airport View Apartment Hotel",
  description:
    "Convenient 10-15 minute access to Lagos MMIA International & MMA2 Domestic Terminals from central Ikeja. Flexible day-use stays, 24/7 power, and high-speed fibre WiFi.",
};

export default function AirportTransitPage() {
  const transitFeatures = [
    {
      title: "Fast Airport Transfer Access",
      desc: "Reach MMIA International & MMA2 Domestic Terminals in 10-15 minutes via Awolowo Way & Airport Road without cross-city gridlock.",
      icon: <Plane className="w-5 h-5 text-[#C5A880]" />,
    },
    {
      title: "Flexible Day-Use & Short Stays",
      desc: "Perfect for long flight connections or day layovers requiring a comfortable bed, hot shower, and work desk without a full overnight charge.",
      icon: <Clock className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: "Luggage Storage & Power Showers",
      desc: "Sound-insulated rooms, high-pressure hot rainfall showers, clean fresh towels, and 24/7 uninterrupted power backup.",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: "High-Speed Fibre WiFi (24/7)",
      desc: "Stay fully connected with uninterrupted internet to manage work, boarding passes, remote meetings, and communications.",
      icon: <Zap className="w-5 h-5 text-amber-400" />,
    },
  ];

  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-[#d4bc96] text-xs font-semibold">
          <Plane className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Airport Proximity &amp; Transit Hub</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Airport Transit &amp; Central Ikeja Convenience
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Located at 6 Olaide Tomori Street, Off Medical Road, Ikeja, Lagos — offering rapid airport connectivity with the comforts of a serene serviced apartment hotel.
        </p>
      </section>

      {/* Proximity Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AirportProximityBadge />
      </section>

      {/* Transit Key Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">
            Designed for Business &amp; Transit
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Everything You Need for a Restful Stay in Lagos
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {transitFeatures.map((feat, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-[#12161f]/80 border border-white/10 hover:border-[#C5A880]/40 transition-all space-y-3 shadow-xl"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0e121a] border border-white/10 flex items-center justify-center">
                {feat.icon}
              </div>
              <h3 className="font-bold text-white text-base font-serif">
                {feat.title}
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Shuttle & Room Booking Box */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#12161f]/90 border border-[#C5A880]/30 rounded-3xl p-8 sm:p-10 shadow-2xl text-center space-y-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Need a Room or Airport Assistance?
          </h3>
          <p className="text-sm text-stone-300 max-w-lg mx-auto leading-relaxed">
            Our front desk is available 24/7. Message us on WhatsApp or reserve your room online for instant confirmation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={getWhatsAppLink("Hello Ikeja Airport View Front Desk, I would like to inquire about room booking and airport transfer assistance.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors flex items-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Connect on WhatsApp</span>
            </a>
            <Link
              href="/book"
              className="bg-gradient-to-r from-[#C5A880] to-[#b39164] hover:from-[#d4bc96] hover:to-[#c5a880] text-[#12161f] font-bold px-6 py-3.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-md hover:scale-105"
            >
              <span>Book a Room Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
