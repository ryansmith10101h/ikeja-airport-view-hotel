"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, MapPin, Calendar } from "lucide-react";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export default function StickyMobileCTA() {
  return (
    <aside aria-label="Mobile quick actions" className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-navy-950/95 backdrop-blur-md border-t border-white/10 px-3 py-2.5 shadow-2xl">
      <div className="grid grid-cols-4 gap-1.5 max-w-md mx-auto">
        {/* Call Now */}
        <a
          href={`tel:${HOTEL_INFO.phone}`}
          className="flex flex-col items-center justify-center gap-1 p-1.5 rounded-lg text-stone-200 hover:text-white hover:bg-white/5 transition-colors text-[10px] font-medium"
        >
          <div className="w-8 h-8 rounded-full bg-navy-800 flex items-center justify-center text-brand-400">
            <Phone className="w-4 h-4" />
          </div>
          <span>Call Now</span>
        </a>

        {/* WhatsApp Direct */}
        <a
          href={getWhatsAppLink("Hello Ikeja Airport View, I want to inquire about booking a room / airport pickup.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 p-1.5 rounded-lg text-emerald-400 hover:text-emerald-300 hover:bg-white/5 transition-colors text-[10px] font-medium"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <MessageSquare className="w-4 h-4" />
          </div>
          <span>WhatsApp</span>
        </a>

        {/* Get Directions / Map */}
        <Link
          href="/contact#map"
          className="flex flex-col items-center justify-center gap-1 p-1.5 rounded-lg text-stone-200 hover:text-white hover:bg-white/5 transition-colors text-[10px] font-medium"
        >
          <div className="w-8 h-8 rounded-full bg-navy-800 flex items-center justify-center text-brand-400">
            <MapPin className="w-4 h-4" />
          </div>
          <span>Directions</span>
        </Link>

        {/* Book Room */}
        <Link
          href="/book"
          className="flex flex-col items-center justify-center gap-1 p-1.5 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 text-navy-950 hover:brightness-110 transition-all text-[10px] font-bold shadow-glow"
        >
          <div className="w-8 h-8 rounded-full bg-navy-950/20 flex items-center justify-center text-navy-950">
            <Calendar className="w-4 h-4" />
          </div>
          <span>Book Now</span>
        </Link>
      </div>
    </aside>
  );
}
