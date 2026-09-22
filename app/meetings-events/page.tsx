import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { Briefcase, Users, Tv, Wifi, Utensils, CheckCircle2, MessageSquare, ArrowRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { getWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Executive Meetings & Boardrooms | Ikeja Airport View",
  description:
    "State-of-the-art corporate boardrooms, conference spaces, and rooftop event terraces near Lagos Airport. High-speed fibre WiFi, video conferencing, and bespoke catering.",
};

export default function MeetingsEventsPage() {
  const venues = [
    {
      title: "The Aviator Executive Boardroom",
      capacity: "Up to 18 Delegates",
      desc: "Designed for high-stakes executive board meetings, strategy sessions, and investor presentations. Features an 85-inch 4K screen, Polycom conferencing, and executive ergonomic leather seating.",
      image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=800&q=80",
      features: ["85\" 4K Screen & HDMI/AirPlay", "Polycom Video Conferencing", "Dedicated Fibre WiFi (500Mbps)", "All-Day Gourmet Coffee & Tea Station"],
    },
    {
      title: "The Horizon Rooftop Event Terrace",
      capacity: "Up to 120 Guests",
      desc: "An unmatched open-air rooftop venue overlooking the airport runway and Ikeja skyline. Perfect for corporate cocktail mixers, diaspora homecoming celebrations, and private product launches.",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
      features: ["Panoramic Runway Views", "Live Grill & Suya Station", "State-of-the-Art Sound & Mood Lighting", "Dedicated Event Bar & Staff"],
    },
  ];

  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <Briefcase className="w-3.5 h-3.5 text-brand-400" />
          <span>Corporate &amp; Private Event Venues</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Executive Meetings &amp; Rooftop Events
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Host high-impact business meetings, board retreats, and memorable celebrations minutes from Lagos airport with flawless audio-visual technology and bespoke dining.
        </p>
      </section>

      {/* Venues Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {venues.map((venue, index) => (
            <div
              key={index}
              className="bg-navy-900/60 border border-white/10 rounded-3xl overflow-hidden shadow-luxury-dark hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] bg-navy-950">
                <Image
                  src={venue.image}
                  alt={venue.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 bg-navy-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-xs font-semibold text-brand-300">
                  {venue.capacity}
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {venue.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                    {venue.desc}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/10">
                  {venue.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-stone-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-400">
            Event Consultation
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Request an Event Proposal &amp; Quote
          </h2>
          <p className="text-stone-400 text-sm">
            Fill out the form below or chat with our events coordinator directly on WhatsApp.
          </p>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}
