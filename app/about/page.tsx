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
  ArrowRight
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/data/hotel-data";

export const metadata: Metadata = {
  title: "About Us | Ikeja Airport View Hotel Lagos",
  description:
    "Learn about Ikeja Airport View Hotel & Suites, our commitment to soundproof luxury, 24/7 uninterrupted power, armed security, and premier proximity to Lagos MMIA Airport.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 space-y-20">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <Award className="w-3.5 h-3.5 text-brand-400" />
          <span>Boutique Aviation Hospitality</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Redefining the Lagos Airport Experience
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
          Ikeja Airport View was founded to solve the core challenges faced by international executives, transit passengers, and visitors in Lagos: unpredictable airport traffic, power outages, and noisy accommodations.
        </p>
      </section>

      {/* Narrative Section with Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              A Sanctuary of Silence and Reliability Minutes from the Runway
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed">
              Located strategically along Airport Road in Ikeja GRA, our boutique hotel sits just 1.8km from Murtala Muhammed International Airport (MMIA) and 2.2km from MMA2 Domestic Terminal.
            </p>
            <p className="text-stone-300 text-sm leading-relaxed">
              We invested in industrial-grade acoustic triple-glazed windows that block aircraft and street noise, allowing guests to watch commercial jets take off while enjoying absolute pin-drop silence in their rooms.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-sm text-stone-200">
                <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                <span>Zero power outages guaranteed with triple-redundant electrical infrastructure</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-200">
                <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                <span>Round-the-clock armed security &amp; biometric access control</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-200">
                <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                <span>Dedicated on-demand chauffeur airport shuttle 24 hours a day</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-luxury-dark border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
              alt="Ikeja Airport View Building Exterior"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Triple Pillar Commitment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl bg-navy-900/60 border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-navy-950 border border-white/10 flex items-center justify-center text-amber-400">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">
              100% Unbroken Clean Power
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Triple-redundancy power system combining dual industrial Cummins generators, grid synchronization, and solar backup so your AC, WiFi, and devices never stop.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-navy-900/60 border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-navy-950 border border-white/10 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">
              Multi-Tier Perimeter Security
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              24/7 armed security personnel, secure access-controlled elevators, and continuous CCTV surveillance across all public hallways and perimeter grounds.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-navy-900/60 border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-navy-950 border border-white/10 flex items-center justify-center text-blue-400">
              <Plane className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">
              Guaranteed Airport Punctuality
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              With our 3-minute transit distance and on-demand chauffeur fleet, you never have to wake up 4 hours early just to beat Lagos traffic.
            </p>
          </div>
        </div>
      </section>

      {/* Book CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
          Experience the Difference on Your Next Lagos Visit
        </h2>
        <Link
          href="/book"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-navy-950 font-bold px-8 py-4 rounded-xl text-base shadow-glow transition-all hover:scale-105"
        >
          <span>Reserve Your Room Now</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
