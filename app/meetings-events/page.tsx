import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { Briefcase, Users, Tv, Wifi, Utensils, CheckCircle2, MessageSquare, ArrowRight, Building2 } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { getWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Meetings & Intimate Events | Ikeja Airport View Apartment Hotel",
  description:
    "Executive meeting room, workspace lounge, and open-air rooftop terrace in central Ikeja, Lagos. 24/7 power, high-speed fibre internet, and tailored catering.",
};

export default function MeetingsEventsPage() {
  const venues = [
    {
      title: "Executive Business Meeting Room",
      capacity: "Up to 16 Delegates",
      desc: "Designed for executive strategy sessions, team workshops, and presentations. Equipped with smart presentation display, high-speed WiFi, conference audio, and ergonomic executive seating.",
      image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=800&q=80",
      features: ["Smart 4K Screen & HDMI/Wireless Mirroring", "High-Speed Fibre Internet (24/7 Power)", "Dedicated Executive Seating & Work Tables", "All-Day Tea, Coffee & Refreshment Service"],
    },
    {
      title: "Open-Air Rooftop Terrace & Lounge",
      capacity: "Up to 80 Guests",
      desc: "An atmospheric open-air rooftop venue in central Ikeja. Ideal for corporate networking mixers, intimate birthday dinners, diaspora gatherings, and private celebrations.",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
      features: ["Open-Air Seating with City Skyline Views", "Live Charcoal Suya & BBQ Station", "Ambient Evening Mood Lighting & Sound", "Dedicated Event Bar & Hospitality Staff"],
    },
  ];

  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-[#d4bc96] text-xs font-semibold">
          <Briefcase className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Meetings, Workspace &amp; Rooftop Events</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Executive Meetings &amp; Private Gatherings
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Host productive business meetings, team work sessions, and intimate celebrations in central Ikeja with guaranteed 24/7 electricity, stable WiFi, and customized catering.
        </p>
      </section>

      {/* Venues Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {venues.map((venue, index) => (
            <div
              key={index}
              className="bg-[#12161f]/80 border border-white/10 rounded-3xl overflow-hidden shadow-2xl hover:border-[#C5A880]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] bg-[#0e121a]">
                <Image
                  src={venue.image}
                  alt={venue.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#0e121a]/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-xs font-semibold text-[#d4bc96]">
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

                <div className="space-y-2 pt-3 border-t border-white/10">
                  {venue.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-stone-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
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
          <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">
            Event Consultation
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Request an Event Proposal &amp; Quote
          </h2>
          <p className="text-stone-300 text-sm">
            Fill out the form below or chat with our front desk team directly on WhatsApp for immediate response.
          </p>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}
