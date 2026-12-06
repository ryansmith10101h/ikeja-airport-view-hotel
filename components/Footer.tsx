import React from "react";
import Link from "next/link";
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  ShieldCheck, 
  Zap, 
  Clock,
  Plane,
  ArrowUpRight
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0e121a] text-stone-300 border-t border-white/10 relative overflow-hidden">
      {/* Subtle Restrained Accent Border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#C5A880]/40 to-transparent" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d4bc96] via-[#c5a880] to-[#96774e] flex items-center justify-center text-[#12161f] font-bold shadow-md">
                <Building2 className="w-5 h-5 text-[#12161f]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-tight text-white group-hover:text-[#d4bc96] transition-colors">
                  IKEJA AIRPORT VIEW
                </span>
                <span className="text-[10px] tracking-widest uppercase text-[#C5A880] font-semibold">
                  Hotel &amp; Apartments • Ikeja, Lagos
                </span>
              </div>
            </Link>

            <p className="text-sm text-stone-400 leading-relaxed max-w-md">
              Comfortable accommodation with the convenience of central Ikeja and effortless airport access. Designed for business executives, tourists, families, and short-stay travellers.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#12161f] border border-white/10 text-xs text-[#d4bc96]">
                <Zap className="w-3 h-3 text-amber-400" />
                <span>24-Hour Power</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#12161f] border border-white/10 text-xs text-[#d4bc96]">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                <span>24/7 Security</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#12161f] border border-white/10 text-xs text-[#d4bc96]">
                <Plane className="w-3 h-3 text-[#C5A880]" />
                <span>Airport Connectivity</span>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-semibold text-white tracking-wide uppercase text-xs">
              Accommodations
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/rooms" className="hover:text-[#d4bc96] transition-colors">
                  All Rooms &amp; Apartments
                </Link>
              </li>
              <li>
                <Link href="/rooms/serviced-apartment-suite" className="hover:text-[#d4bc96] transition-colors">
                  Apartment (₦95,000)
                </Link>
              </li>
              <li>
                <Link href="/rooms/airport-view-room" className="hover:text-[#d4bc96] transition-colors">
                  Airport View Room (₦85,000)
                </Link>
              </li>
              <li>
                <Link href="/rooms/deluxe-room" className="hover:text-[#d4bc96] transition-colors">
                  Dulux Room (₦70,000)
                </Link>
              </li>
              <li>
                <Link href="/rooms/standard-room" className="hover:text-[#d4bc96] transition-colors">
                  Standard Room
                </Link>
              </li>
            </ul>
          </div>

          {/* Hotel Features */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-semibold text-white tracking-wide uppercase text-xs">
              Experience &amp; Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/dining" className="hover:text-[#d4bc96] transition-colors">
                  Dining &amp; Rooftop Lounge
                </Link>
              </li>
              <li>
                <Link href="/airport-transit" className="hover:text-[#d4bc96] transition-colors">
                  Airport Proximity &amp; Transit
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#d4bc96] transition-colors">
                  Photo Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-semibold text-white tracking-wide uppercase text-xs">
              Location &amp; Inquiries
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A880] shrink-0 mt-1" />
                <span className="text-stone-300 text-xs leading-relaxed">
                  {HOTEL_INFO.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A880] shrink-0" />
                <a href={`tel:${HOTEL_INFO.phone}`} className="hover:text-white transition-colors text-xs font-medium">
                  {HOTEL_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a 
                  href={getWhatsAppLink("Hello Ikeja Airport View Apartment Hotel, I would like to make an inquiry.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 transition-colors text-xs font-medium"
                >
                  WhatsApp: +{HOTEL_INFO.whatsapp}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A880] shrink-0" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-white transition-colors text-xs">
                  {HOTEL_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <ArrowUpRight className="w-4 h-4 text-[#C5A880] shrink-0" />
                <a
                  href={HOTEL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors text-xs font-medium text-[#d4bc96]"
                >
                  Instagram: {HOTEL_INFO.instagram}
                </a>
              </div>
              <div className="flex items-center gap-2.5 pt-1 text-xs text-stone-400">
                <Clock className="w-4 h-4 text-[#C5A880] shrink-0" />
                <span>Front Desk: 24/7 Hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="space-y-1">
            <div>
              &copy; {currentYear} {HOTEL_INFO.name}. All Rights Reserved. Ikeja, Lagos, Nigeria.
            </div>
            <div className="text-[11px] text-stone-500 italic">
              Demo concept. Content and rates to be confirmed with the hotel.
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-stone-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-stone-300 transition-colors">Terms of Booking</Link>
            <Link href="/contact" className="hover:text-stone-300 transition-colors">Map &amp; Directions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
