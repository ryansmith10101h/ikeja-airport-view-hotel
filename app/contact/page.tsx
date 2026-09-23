import React from "react";
import { Metadata } from "next";
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  Clock, 
  Plane, 
  Navigation,
  ExternalLink,
  Building2
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact & Directions | Ikeja Airport View Apartment Hotel",
  description:
    "Find Ikeja Airport View Apartment Hotel at 6 Olaide Tomori Street, Off Medical Road, Ikeja, Lagos. 24/7 reception, reservations hotline +234 916 001 0007, and interactive directions.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-[#d4bc96] text-xs font-semibold">
          <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Ikeja, Lagos, Nigeria</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Contact &amp; Location
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Our front desk and reservation management team are available 24/7 to assist with room requests, corporate bookings, and directions.
        </p>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Address */}
            <div className="p-6 rounded-2xl bg-[#12161f]/80 border border-white/10 space-y-2 shadow-lg">
              <div className="flex items-center gap-2 text-[#C5A880] font-bold text-sm">
                <MapPin className="w-4 h-4" />
                <span>Hotel Address</span>
              </div>
              <p className="text-sm text-stone-200 leading-relaxed font-medium">
                {HOTEL_INFO.address}
              </p>
              <div className="text-xs text-[#d4bc96] pt-1">
                📍 Off Medical Road, Ikeja (Central Lagos Location)
              </div>
            </div>

            {/* Direct Telephone Hotline */}
            <div className="p-6 rounded-2xl bg-[#12161f]/80 border border-white/10 space-y-3 shadow-lg">
              <div className="flex items-center gap-2 text-[#C5A880] font-bold text-sm">
                <Phone className="w-4 h-4" />
                <span>Telephone Contact</span>
              </div>
              <div className="space-y-1 text-sm">
                <div>
                  <a href={`tel:${HOTEL_INFO.phone}`} className="text-white hover:text-[#d4bc96] transition-colors font-medium">
                    {HOTEL_INFO.phone} (Front Desk &amp; Reservations)
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp Support */}
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-3 shadow-lg">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Messaging</span>
              </div>
              <p className="text-xs text-stone-300">
                Connect directly with our front desk for quick room availability, booking requests, or directions.
              </p>
              <a
                href={getWhatsAppLink("Hello Ikeja Airport View Apartment Hotel, I would like to make an inquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-colors shadow-md"
              >
                <span>Chat on WhatsApp (+{HOTEL_INFO.whatsapp})</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Email Addresses */}
            <div className="p-6 rounded-2xl bg-[#12161f]/80 border border-white/10 space-y-2 text-xs shadow-lg">
              <div className="flex items-center gap-2 text-[#C5A880] font-bold text-sm">
                <Mail className="w-4 h-4" />
                <span>Email Enquiries</span>
              </div>
              <div className="text-stone-300 space-y-1">
                <div>Reservations: <a href={`mailto:${HOTEL_INFO.email}`} className="text-white underline">{HOTEL_INFO.email}</a></div>
                <div>General: <a href={`mailto:${HOTEL_INFO.frontDeskEmail}`} className="text-white underline">{HOTEL_INFO.frontDeskEmail}</a></div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section id="map" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
            <Navigation className="w-5 h-5 text-[#C5A880]" />
            <span>Map &amp; Directions</span>
          </h2>
          <a
            href="https://maps.google.com/?q=6+Olaide+Tomori+Street+Off+Medical+Road+Ikeja+Lagos"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#d4bc96] hover:text-[#e8d7be] flex items-center gap-1"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="w-full h-96 rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative bg-[#0e121a]">
          <iframe
            title="Ikeja Airport View Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.388828623447!2d3.3395!3d6.5964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b922a45486ab9%3A0x8e87858c89c8a957!2sOlaide%20Tomori%20St%2C%20Ikeja%20101233%2C%20Ikeja%2C%20Lagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full grayscale contrast-125 opacity-90 hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </section>
    </div>
  );
}
