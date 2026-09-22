import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { Utensils, Sparkles, Clock, Phone, MessageSquare, Flame } from "lucide-react";
import DiningMenuViewer from "@/components/DiningMenuViewer";
import { MENU_ITEMS, HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The Horizon Rooftop Lounge & Restaurant | Ikeja Airport View",
  description:
    "Experience panoramic runway views and authentic Nigerian cuisine, signature grills, seafood delicacies, and craft cocktails at The Horizon Rooftop Restaurant in Ikeja.",
};

export default function DiningPage() {
  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Hero Header */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <Utensils className="w-3.5 h-3.5 text-brand-400" />
          <span>The Horizon Rooftop Lounge &amp; Restaurant</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Runway Views &amp; Culinary Excellence
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          From slow-simmered Lagos Seafood Okro to sizzling charcoal Asun, aged steaks, and signature craft cocktails under the Lagos night sky.
        </p>

        {/* Operating Hours Quick Banner */}
        <div className="inline-flex flex-wrap items-center justify-center gap-4 p-4 rounded-2xl bg-navy-900/80 border border-white/10 text-xs text-stone-300 mt-4">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-brand-400" />
            <span>Breakfast Buffet: <strong>6:30 AM - 10:30 AM</strong></span>
          </div>
          <span className="hidden sm:inline text-stone-600">•</span>
          <div>All-Day Dining &amp; Rooftop Bar: <strong>11:00 AM - 11:30 PM</strong></div>
          <span className="hidden sm:inline text-stone-600">•</span>
          <div className="text-emerald-400 font-medium">24/7 In-Room Dining for Guests</div>
        </div>
      </section>

      {/* Interactive Menu Viewer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-400">
            A La Carte Menu
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Curated by Master Executive Chefs
          </h2>
        </div>

        <DiningMenuViewer menuItems={MENU_ITEMS} />
      </section>

      {/* Table Reservation & Room Service CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-navy-900 to-navy-950 border border-brand-500/30 rounded-3xl p-8 sm:p-10 shadow-luxury-dark text-center space-y-6">
          <div className="space-y-2 max-w-xl mx-auto">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Reserve a Table or Order Room Service
            </h3>
            <p className="text-sm text-stone-300">
              Host a private business lunch, romantic dinner on our terrace, or order directly to your suite.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={getWhatsAppLink("Hello, I would like to reserve a table at The Horizon Rooftop Restaurant for tonight.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors flex items-center gap-2 shadow-glow"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Reserve Table via WhatsApp</span>
            </a>
            <a
              href={`tel:${HOTEL_INFO.phone}`}
              className="bg-navy-800 hover:bg-navy-700 text-stone-200 border border-white/10 font-bold px-6 py-3.5 rounded-xl text-sm transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-brand-400" />
              <span>Call Restaurant: {HOTEL_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
