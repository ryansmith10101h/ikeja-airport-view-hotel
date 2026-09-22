import React from "react";
import Link from "next/link";
import { 
  Plane, 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  ShieldCheck, 
  Zap, 
  Clock,
  ArrowUpRight
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-stone-300 border-t border-white/10 relative overflow-hidden">
      {/* Decorative Gold Accent Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-navy-950 font-bold shadow-glow">
                <Plane className="w-5 h-5 text-navy-950" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-tight text-white">
                  IKEJA AIRPORT VIEW
                </span>
                <span className="text-[10px] tracking-widest uppercase text-brand-400 font-semibold">
                  Hotel • Suites • Transit Lounge
                </span>
              </div>
            </Link>

            <p className="text-sm text-stone-400 leading-relaxed max-w-md">
              Lagos&apos; premier boutique airport hotel offering acoustic soundproofing, 24/7 uninterrupted power, signature rooftop dining, and 3-minute complimentary chauffeur transfers to MMIA &amp; MMA2.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-900 border border-white/10 text-xs text-brand-300">
                <Zap className="w-3 h-3 text-brand-400" />
                <span>24/7 Redundant Power</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-900 border border-white/10 text-xs text-brand-300">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                <span>Armed Security</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-900 border border-white/10 text-xs text-brand-300">
                <Plane className="w-3 h-3 text-brand-400" />
                <span>3 Mins to Terminals</span>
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
                <Link href="/rooms" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span>All Rooms &amp; Suites</span>
                </Link>
              </li>
              <li>
                <Link href="/rooms/deluxe-runway-view-room" className="hover:text-brand-400 transition-colors">
                  Deluxe Runway View Room
                </Link>
              </li>
              <li>
                <Link href="/rooms/executive-business-suite" className="hover:text-brand-400 transition-colors">
                  Executive Business Suite
                </Link>
              </li>
              <li>
                <Link href="/rooms/presidential-penthouse-two-bedroom" className="hover:text-brand-400 transition-colors">
                  Presidential Penthouse
                </Link>
              </li>
              <li>
                <Link href="/rooms/classic-comfort-transit-room" className="hover:text-brand-400 transition-colors">
                  Transit Day-Rooms
                </Link>
              </li>
            </ul>
          </div>

          {/* Guest Services & Dining */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-semibold text-white tracking-wide uppercase text-xs">
              Hospitality &amp; Transit
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/airport-transit" className="hover:text-brand-400 transition-colors flex items-center gap-1">
                  <span>Airport Shuttle Service</span>
                  <ArrowUpRight className="w-3 h-3 text-brand-400" />
                </Link>
              </li>
              <li>
                <Link href="/dining" className="hover:text-brand-400 transition-colors">
                  The Horizon Rooftop &amp; Grill
                </Link>
              </li>
              <li>
                <Link href="/meetings-events" className="hover:text-brand-400 transition-colors">
                  Executive Boardrooms
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-brand-400 transition-colors">
                  Photo &amp; Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-brand-400 transition-colors text-stone-500">
                  Staff / Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Nigerian Contact Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-semibold text-white tracking-wide uppercase text-xs">
              Direct Contact &amp; Location
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-1" />
                <span className="text-stone-400 text-xs leading-relaxed">
                  {HOTEL_INFO.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <a href={`tel:${HOTEL_INFO.phone}`} className="hover:text-white transition-colors text-xs">
                  {HOTEL_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a 
                  href={getWhatsAppLink("Hello Ikeja Airport View, I would like to make an inquiry.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 transition-colors text-xs font-medium"
                >
                  WhatsApp: +{HOTEL_INFO.whatsapp}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-white transition-colors text-xs">
                  {HOTEL_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 pt-1 text-xs text-stone-400">
                <Clock className="w-4 h-4 text-brand-400 shrink-0" />
                <span>Front Desk: 24 Hours / 7 Days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div>
            &copy; {currentYear} {HOTEL_INFO.name}. All Rights Reserved. Registered in Lagos, Nigeria.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-stone-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-stone-300 transition-colors">Terms of Booking</Link>
            <Link href="/contact" className="hover:text-stone-300 transition-colors">Directions &amp; Map</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
