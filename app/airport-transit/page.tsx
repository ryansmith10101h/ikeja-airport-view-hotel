import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { Plane, Clock, ShieldCheck, Zap, Wifi, CheckCircle2, Phone, MessageSquare, ArrowRight } from "lucide-react";
import AirportProximityBadge from "@/components/AirportProximityBadge";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Airport Transit & 24/7 Shuttle Service | Ikeja Airport View",
  description:
    "Complimentary 24/7 airport chauffeur shuttle to Lagos MMIA International & MMA2 Domestic Terminals. Day-use layover rooms with power showers and high-speed WiFi.",
};

export default function AirportTransitPage() {
  const transitFeatures = [
    {
      title: "24/7 On-Demand Chauffeur Shuttle",
      desc: "Our luxury air-conditioned executive fleet picks you up right at the arrivals gate and drops you at departures in 3 minutes.",
      icon: <Plane className="w-5 h-5 text-brand-400" />,
    },
    {
      title: "Flexible Day-Use Rates (6h & 10h)",
      desc: "Ideal for long domestic-to-international flight connections without paying for a full overnight stay.",
      icon: <Clock className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: "Secure Luggage Storage & Fast Refresh",
      desc: "Soundproof room, rainfall power shower, fresh plush towels, and fast 500Mbps WiFi to get work done before boarding.",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: "Flight Status Monitoring by Concierge",
      desc: "Our front desk keeps an eye on your departure flight status to ensure you leave exactly on time.",
      icon: <Zap className="w-5 h-5 text-amber-400" />,
    },
  ];

  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <Plane className="w-3.5 h-3.5 text-brand-400" />
          <span>Lagos Airport Transit &amp; Shuttle Hub</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Effortless Airport Transfers &amp; Layover Comfort
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Positioned 3 minutes from both Murtala Muhammed International Airport (MMIA) and MMA2 Domestic Terminal, we guarantee zero transit stress.
        </p>
      </section>

      {/* Proximity Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AirportProximityBadge />
      </section>

      {/* Transit Key Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-400">
            Designed for Travellers
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            The Ultimate Layover Experience in Lagos
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {transitFeatures.map((feat, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-navy-900/60 border border-white/10 hover:border-brand-500/40 transition-all space-y-3 shadow-luxury-dark"
            >
              <div className="w-10 h-10 rounded-xl bg-navy-950 border border-white/10 flex items-center justify-center">
                {feat.icon}
              </div>
              <h3 className="font-bold text-white text-base">
                {feat.title}
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Shuttle Reservation Box */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy-900/80 border border-brand-500/30 rounded-3xl p-8 sm:p-10 shadow-luxury-dark text-center space-y-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Need an Airport Pickup Today?
          </h3>
          <p className="text-sm text-stone-300 max-w-lg mx-auto">
            Send your airline name and flight number directly to our chauffeur desk via WhatsApp for immediate coordination.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={getWhatsAppLink("Hello Ikeja Airport View Transport Desk, I need an airport pickup from MMIA/MMA2. My flight details are: ")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors flex items-center gap-2 shadow-glow"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Request Chauffeur on WhatsApp</span>
            </a>
            <Link
              href="/book"
              className="bg-brand-500 hover:bg-brand-400 text-navy-950 font-bold px-6 py-3.5 rounded-xl text-sm transition-all flex items-center gap-2"
            >
              <span>Book Day-Room or Suite</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
