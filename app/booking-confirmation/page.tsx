"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { 
  CheckCircle2, 
  Printer, 
  MessageSquare, 
  MapPin, 
  Phone, 
  Calendar, 
  ShieldCheck, 
  Plane, 
  Zap,
  ArrowRight,
  Loader2,
  Building2
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

function BookingConfirmationContent() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("ref") || "IAV-2026-CONFIRMED";

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="pt-24 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Success Badge */}
      <div className="text-center space-y-3">
        <div className="w-20 h-20 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-glow">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
          Reservation Request Confirmed!
        </h1>
        <p className="text-stone-300 text-sm max-w-md mx-auto">
          Thank you for choosing Ikeja Airport View Apartment Hotel. We look forward to hosting you in Ikeja, Lagos.
        </p>
      </div>

      {/* Voucher Box */}
      <div className="bg-[#12161f]/90 border border-[#C5A880]/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Reference Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#0e121a] border border-white/10">
          <div>
            <div className="text-[11px] text-stone-400 uppercase tracking-wider">
              Booking Reference Number
            </div>
            <div className="font-serif text-2xl font-bold text-[#d4bc96]">
              {reference}
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-full border border-emerald-500/20 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Direct Reservation Request</span>
          </div>
        </div>

        {/* Essential Stay Notice */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-300 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <div className="text-stone-400 font-medium">Hotel Address</div>
            <div className="text-white font-semibold">{HOTEL_INFO.address}</div>
            <div className="text-[#d4bc96]">Central Ikeja • Off Medical Road</div>
          </div>

          <div className="space-y-1 sm:text-right">
            <div className="text-stone-400 font-medium">24/7 Front Desk Hotline</div>
            <div className="text-white font-semibold">{HOTEL_INFO.phone}</div>
            <div className="text-emerald-400">24-hour power supply &amp; Guest Front Desk</div>
          </div>
        </div>

        {/* Airport Shuttle Information */}
        <div className="p-4 rounded-2xl bg-[#C5A880]/10 border border-[#C5A880]/20 space-y-2 text-xs">
          <div className="flex items-center gap-2 text-[#d4bc96] font-bold">
            <Plane className="w-4 h-4 text-[#C5A880]" />
            <span>Airport Transit Coordination</span>
          </div>
          <p className="text-stone-300 leading-relaxed">
            If you provided your flight details, our reservations and concierge desk will coordinate your pickup or transfer smoothly. You can also message our front desk directly on WhatsApp upon landing.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 bg-[#1a202c] hover:bg-[#252d3d] text-stone-200 border border-white/10 font-semibold py-3 px-4 rounded-xl text-xs transition-colors"
          >
            <Printer className="w-4 h-4 text-[#C5A880]" />
            <span>Print Booking Voucher</span>
          </button>

          <a
            href={getWhatsAppLink(`Hello Ikeja Airport View, here is my booking reference: ${reference}. Please confirm my room reservation.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold py-3 px-4 rounded-xl text-xs transition-colors shadow-md"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Send Voucher to WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Back to Home CTA */}
      <div className="text-center pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#d4bc96] hover:text-[#e8d7be] transition-colors"
        >
          <span>Return to Homepage</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

export default function BookingConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 pb-20 text-center text-stone-400">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#C5A880] mb-2" />
        <p>Loading confirmation voucher...</p>
      </div>
    }>
      <BookingConfirmationContent />
    </Suspense>
  );
}
