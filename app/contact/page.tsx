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
  ExternalLink 
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact & Directions | Ikeja Airport View Hotel Lagos",
  description:
    "Get directions to Ikeja Airport View along Airport Road, Ikeja GRA, Lagos. 3 minutes to MMIA & MMA2 airport terminals. 24/7 front desk hotline and WhatsApp support.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <MapPin className="w-3.5 h-3.5 text-brand-400" />
          <span>Ikeja GRA, Lagos, Nigeria</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Contact &amp; Location Directions
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Our front desk and airport concierge team are available 24 hours a day, 7 days a week to assist with your reservations and airport pickups.
        </p>
      </section>

      {/* Main Grid: Contact Info Cards & Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Quick Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Address Card */}
            <div className="p-6 rounded-2xl bg-navy-900/60 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-brand-400 font-bold text-sm">
                <MapPin className="w-4 h-4" />
                <span>Physical Address</span>
              </div>
              <p className="text-sm text-stone-200 leading-relaxed font-medium">
                {HOTEL_INFO.address}
              </p>
              <div className="text-xs text-brand-300 pt-1">
                📍 3 minutes from MMIA Terminal 1 &amp; 2
              </div>
            </div>

            {/* Direct Phone Lines */}
            <div className="p-6 rounded-2xl bg-navy-900/60 border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-brand-400 font-bold text-sm">
                <Phone className="w-4 h-4" />
                <span>24/7 Telephone Hotlines</span>
              </div>
              <div className="space-y-1 text-sm">
                <div>
                  <a href={`tel:${HOTEL_INFO.phone}`} className="text-white hover:text-brand-300 transition-colors font-medium">
                    {HOTEL_INFO.phone} (Primary Front Desk)
                  </a>
                </div>
                <div>
                  <a href={`tel:${HOTEL_INFO.phoneAlt}`} className="text-stone-300 hover:text-brand-300 transition-colors">
                    {HOTEL_INFO.phoneAlt} (Airport Chauffeur Dispatch)
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp Live Support */}
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Instant Helpdesk</span>
              </div>
              <p className="text-xs text-stone-300">
                Chat live with our reservations coordinator for fast bookings, airport pickup status, or table reservations.
              </p>
              <a
                href={getWhatsAppLink("Hello Ikeja Airport View, I would like to get direct assistance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-colors shadow-md"
              >
                <span>Chat on WhatsApp (+{HOTEL_INFO.whatsapp})</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Email Addresses */}
            <div className="p-6 rounded-2xl bg-navy-900/60 border border-white/10 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-brand-400 font-bold text-sm">
                <Mail className="w-4 h-4" />
                <span>Email Enquiries</span>
              </div>
              <div className="text-stone-300 space-y-1">
                <div>Reservations: <a href={`mailto:${HOTEL_INFO.email}`} className="text-white underline">{HOTEL_INFO.email}</a></div>
                <div>Front Desk: <a href={`mailto:${HOTEL_INFO.frontDeskEmail}`} className="text-white underline">{HOTEL_INFO.frontDeskEmail}</a></div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Google Maps Embed Section */}
      <section id="map" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
            <Navigation className="w-5 h-5 text-brand-400" />
            <span>Interactive Location &amp; Directions Map</span>
          </h2>
          <a
            href="https://maps.google.com/?q=Murtala+Muhammed+International+Airport+Lagos"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1"
          >
            <span>Open in Google Maps App</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="w-full h-96 rounded-3xl overflow-hidden border border-white/10 shadow-luxury-dark relative bg-navy-900">
          <iframe
            title="Ikeja Airport View Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15854.89679198642!2d3.3150!3d6.5780!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8e7fa3f74955%3A0x6b4fb43e7428f522!2sMurtala%20Muhammed%20International%20Airport!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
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
