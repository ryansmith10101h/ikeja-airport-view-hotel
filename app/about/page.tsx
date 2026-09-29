import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { 
  ShieldCheck, 
  Zap, 
  Plane, 
  Wifi, 
  VolumeX, 
  Award, 
  Clock, 
  CheckCircle2,
  ArrowRight,
  Building2,
  MapPin
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/data/hotel-data";

export const metadata: Metadata = {
  title: "About Us | Ikeja Airport View Apartment Hotel Lagos",
  description:
    "Learn about Ikeja Airport View Apartment Hotel at 6 Olaide Tomori Street, Off Medical Road, Ikeja, Lagos. 24/7 uninterrupted power, serviced apartments, dedicated security, and rapid airport connectivity.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 space-y-20">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-[#d4bc96] text-xs font-semibold">
          <Award className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Warm Nigerian Hospitality &amp; Modern Comfort</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Welcome to Ikeja Airport View
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
          Designed to cater to business executives, international diaspora travelers, tourists, and short-stay guests seeking a serene, well-equipped sanctuary in the heart of Ikeja, Lagos.
        </p>
      </section>

      {/* Narrative Section with Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C5A880]">
              <MapPin className="w-4 h-4" />
              <span>{HOTEL_INFO.address}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              A Comfortable Sanctuary in Central Ikeja with Seamless Airport Proximity
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed">
              Situated off Medical Road in central Ikeja, Ikeja Airport View Apartment Hotel provides guests with immediate convenience: quick 10-15 minute access to Murtala Muhammed International Airport (MMIA) and MMA2 Domestic Terminal, combined with immediate proximity to Ikeja&apos;s commercial hubs, Computer Village, Allen Avenue, and Ikeja GRA.
            </p>
            <p className="text-stone-300 text-sm leading-relaxed">
              Whether you are staying for one night during a flight layover, conducting business in Ikeja, or settling in for an extended stay in our serviced apartments, we ensure every detail of your comfort is managed.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-sm text-stone-200">
                <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0" />
                <span>24/7 uninterrupted power with redundant heavy-duty industrial backup generators</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-200">
                <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0" />
                <span>Dedicated on-site security guards, electronic card access &amp; continuous CCTV</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-200">
                <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0" />
                <span>Fast fibre internet WiFi across all suites, rooms, restaurant, and public areas</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
              alt="Ikeja Airport View Apartment Hotel Building Exterior"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Triple Pillar Commitment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl bg-[#12161f]/80 border border-white/10 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#0e121a] border border-white/10 flex items-center justify-center text-amber-400">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">
              24/7 Guaranteed Power
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Uninterrupted clean electrical infrastructure with heavy industrial backup generators to ensure non-stop air conditioning, hot water, and electronic charging.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#12161f]/80 border border-white/10 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#0e121a] border border-white/10 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">
              Safe &amp; Protected Premises
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Around-the-clock trained security personnel, secure access-controlled entries, and continuous CCTV coverage across hotel grounds.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#12161f]/80 border border-white/10 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#0e121a] border border-white/10 flex items-center justify-center text-[#C5A880]">
              <Plane className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">
              Effortless Airport Access
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Located off Medical Road in Ikeja, enjoy smooth 10-15 minute access to MMIA &amp; MMA2 airport terminals for early-morning or late-evening flights.
            </p>
          </div>
        </div>
      </section>

      {/* Book CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
          Experience Comfort on Your Next Lagos Visit
        </h2>
        <Link
          href="/book"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C5A880] to-[#b39164] hover:from-[#d4bc96] hover:to-[#c5a880] text-[#12161f] font-bold px-8 py-4 rounded-full text-base shadow-xl transition-all hover:scale-105"
        >
          <span>Reserve Your Room or Apartment</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
