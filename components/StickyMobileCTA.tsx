"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, Calendar } from "lucide-react";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export default function StickyMobileCTA() {
  return (
    <aside aria-label="Mobile quick actions" className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0e121a]/95 backdrop-blur-md border-t border-white/10 px-4 py-2.5 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* CALL */}
        <a
          href={`tel:${HOTEL_INFO.phone}`}
          className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#1a202c] border border-white/10 text-stone-200 hover:text-white transition-colors text-xs font-semibold"
        >
          <Phone className="w-4 h-4 text-[#C5A880]" />
          <span>CALL</span>
        </a>

        {/* WHATSAPP */}
        <a
          href={getWhatsAppLink("Hello Ikeja Airport View Apartment Hotel, I would like to inquire about room reservations.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 hover:text-white transition-colors text-xs font-semibold"
        >
          <MessageSquare className="w-4 h-4 text-emerald-400" />
          <span>WHATSAPP</span>
        </a>

        {/* BOOK A ROOM */}
        <Link
          href="/book"
          className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-gradient-to-r from-[#C5A880] to-[#b39164] text-[#12161f] hover:brightness-110 transition-all text-xs font-bold shadow-md"
        >
          <Calendar className="w-4 h-4" />
          <span>BOOK</span>
        </Link>
      </div>
    </aside>
  );
}
