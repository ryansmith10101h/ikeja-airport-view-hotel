import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  ShieldCheck,
  Zap,
  Wifi,
  Clock,
  MapPin,
  Phone,
  MessageSquare,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Compass,
  Utensils,
  Plane,
  ChevronDown,
  Home,
  Coffee,
  Sun,
  Car
} from "lucide-react";
import BookingWidget from "@/components/BookingWidget";
import CinematicScrollHero from "@/components/CinematicScrollHero";
import HotelImage from "@/components/HotelImage";
import RoomCard from "@/components/RoomCard";
import { HOTEL_INFO, ROOMS_DATA, FAQS_DATA, MENU_ITEMS, AMENITIES_LIST } from "@/lib/data/hotel-data";
import { HOTEL_IMAGES } from "@/lib/hotelMedia";
import { getWhatsAppLink } from "@/lib/utils";

export default function HomePage() {
  const rooms = ROOMS_DATA;
  const popularDishes = MENU_ITEMS.slice(0, 3);

  const proximityHighlights = [
    {
      title: "Murtala Muhammed Airport (Local & International)",
      distance: "~1 km Local / ~3 km International",
      desc: "Located approx. 1 km from the Local Airport and 3 km from Murtala Muhammed International Airport.",
      icon: <Plane className="w-5 h-5 text-[#C5A880]" />,
    },
    {
      title: "Computer Village & Ikeja Train Station",
      distance: "Minutes Away",
      desc: "Close to Computer Village and Ikeja Train Station for fast access across Lagos commercial districts.",
      icon: <Building2 className="w-5 h-5 text-[#C5A880]" />,
    },
  ];

  return (
    <div>
      {/* ========================================================================= */}
      {/* 1. CINEMATIC 3D SCROLL-DRIVEN HERO SHOWCASE */}
      {/* ========================================================================= */}
      <CinematicScrollHero />

      <div className="space-y-20 sm:space-y-28 pt-14 sm:pt-20">
        {/* ========================================================================= */}
        {/* 1B. DIRECT BOOKING & AVAILABILITY SEARCH */}
        {/* ========================================================================= */}
        <section id="booking-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#12161f]/85 border border-[#C5A880]/30 text-[#d4bc96] text-xs font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>{HOTEL_INFO.address}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
                Check Availability &amp; Reserve Your Stay
              </h2>
              <p className="text-stone-300 text-sm max-w-2xl">
                {HOTEL_INFO.proximityNote}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/book"
                className="bg-gradient-to-r from-[#C5A880] to-[#b39164] hover:from-[#d4bc96] hover:to-[#c5a880] text-[#12161f] font-bold px-6 py-3 rounded-full text-xs sm:text-sm shadow-lg hover:scale-105 transition-all"
              >
                BOOK A ROOM
              </Link>
              <Link
                href="/rooms"
                className="bg-[#1a202c]/80 hover:bg-[#252d3d] text-stone-200 border border-white/15 font-semibold px-6 py-3 rounded-full text-xs sm:text-sm transition-colors"
              >
                EXPLORE ROOMS
              </Link>
            </div>
          </div>

          <BookingWidget />
        </section>

      {/* ========================================================================= */}
      {/* 2. "STAY CLOSE TO WHAT MATTERS" (ACCESSIBILITY & LOCATION) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#12161f]/80 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-xl space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">
              Prime Ikeja Central Location
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Stay Close to What Matters
            </h2>
            <p className="text-stone-300 text-sm">
              Situated off Medical Road in Ikeja, our location connects you directly to Lagos airport terminals, business headquarters, shopping, and entertainment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {proximityHighlights.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0e121a]/80 border border-white/5 hover:border-[#C5A880]/30 transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1a202c] border border-white/10 flex items-center justify-center">
                  {item.icon}
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#C5A880]">{item.distance}</div>
                  <h3 className="font-bold text-white text-base">{item.title}</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. ROOMS & APARTMENTS */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">
              Accommodations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Rooms &amp; Serviced Apartments
            </h2>
            <p className="text-stone-300 text-sm max-w-xl">
              Thoughtfully furnished rooms and self-catering apartments tailored for short leisure stays, business trips, and extended corporate housing.
            </p>
          </div>

          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#d4bc96] hover:text-[#e8d7be] transition-colors group self-start md:self-auto"
          >
            <span>View All Accommodation Details</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rooms.map((room, idx) => (
            <RoomCard key={room.id} room={room} priority={idx === 0} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. WHY STAY WITH US (VERIFIED AMENITIES) */}
      {/* ========================================================================= */}
      <section className="bg-[#12161f]/40 border-y border-white/5 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">
              Guest Comfort &amp; Convenience
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Why Stay at Ikeja Airport View
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed">
              We focus on genuine hospitality essentials that guarantee a peaceful, productive, and comfortable visit to Lagos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AMENITIES_LIST.map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-[#12161f]/70 border border-white/10 hover:border-[#C5A880]/40 transition-all space-y-3 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#0e121a] border border-white/10 flex items-center justify-center text-[#C5A880]">
                    {item.icon === "Coffee" && <Coffee className="w-5 h-5 text-[#C5A880]" />}
                    {item.icon === "Car" && <Car className="w-5 h-5 text-[#C5A880]" />}
                    {item.icon === "Plane" && <Plane className="w-5 h-5 text-[#C5A880]" />}
                    {item.icon === "Clock" && <Clock className="w-5 h-5 text-cyan-400" />}
                    {item.icon === "Sparkles" && <Sparkles className="w-5 h-5 text-amber-400" />}
                    {item.icon === "Wifi" && <Wifi className="w-5 h-5 text-blue-400" />}
                    {item.icon === "Sun" && <Sun className="w-5 h-5 text-amber-400" />}
                    {item.icon === "Utensils" && <Utensils className="w-5 h-5 text-rose-400" />}
                    {item.icon === "Building2" && <Building2 className="w-5 h-5 text-[#C5A880]" />}
                  </div>
                  {item.badge && (
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-md bg-white/5 text-[#d4bc96]">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. ROOFTOP LOUNGE & CONFERENCE CENTRE */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-gradient-to-br from-[#12161f] via-[#0e121a] to-[#12161f] border border-[#C5A880]/30 rounded-3xl p-6 sm:p-12 shadow-2xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-xs font-semibold text-[#d4bc96]">
                <Sun className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Rooftop Lounge &amp; Bar</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                Rooftop Lounge &amp; Bar
              </h2>

              <p className="text-sm text-stone-300 leading-relaxed">
                Soft drinks, wines, and beverages in a relaxed rooftop setting overlooking the local airport and Ikeja train station area.
              </p>

              <div className="space-y-2 pt-1 text-xs text-stone-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
                  <span>Views toward the local airport &amp; Ikeja train station</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
                  <span>Soft drinks, wines, and beverages</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
                  <span>Open-air rooftop terrace seating</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/dining"
                  className="bg-[#C5A880] hover:bg-[#d4bc96] text-[#12161f] font-bold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all"
                >
                  Explore Dining &amp; Drinks
                </Link>
                <a
                  href={getWhatsAppLink("Hello, I would like to inquire about the rooftop lounge at Ikeja Airport View.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/5 hover:bg-white/10 text-stone-200 border border-white/10 px-5 py-3 rounded-xl text-xs sm:text-sm transition-colors"
                >
                  Inquire on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <HotelImage
                src={HOTEL_IMAGES.rooftop}
                alt="Rooftop Lounge and Bar overlooking the local airport and Ikeja train station area"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        {/* Conference Centre Card */}
        <div className="bg-[#12161f]/85 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 shadow-lg">
              <HotelImage
                src={HOTEL_IMAGES.conference}
                alt="Conference Centre accommodating up to 25 guests"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-xs font-semibold text-[#d4bc96]">
                <Building2 className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Up to 25 Guests</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Conference Centre
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed">
                Equipped meeting and event space accommodating up to 25 guests, convenient for business briefings and team sessions right off Medical Road in Ikeja.
              </p>
              <div className="pt-1">
                <a
                  href={getWhatsAppLink("Hello Ikeja Airport View Hotel & Apartments, I would like to inquire about booking the Conference Centre (up to 25 guests).")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-[#d4bc96] border border-[#C5A880]/30 font-semibold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors"
                >
                  <span>Inquire About Conference Bookings</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. DINING & ROOM SERVICE */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">
            Sample menu
          </span>
          <h2 className="font-serif text-3xl font-bold text-white">
            Restaurant &amp; In-Room Dining
          </h2>
          <p className="text-stone-300 text-sm">
            Sample menu — dishes freshly prepared to order. Content and rates to be confirmed with the hotel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popularDishes.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-[#12161f]/70 border border-white/10 space-y-3 shadow-lg flex flex-col justify-between"
            >
              <div className="space-y-3">
                {item.image && (
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0e121a]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-bold text-[#C5A880] tracking-wider">Sample menu</div>
                  <h3 className="font-serif text-base font-bold text-white">{item.name}</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. GUEST REVIEWS */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#12161f]/60 border border-white/10 max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">
            Guest Feedback
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Guest Reviews
          </h2>
          <p className="text-stone-300 text-sm font-medium">
            Guest reviews coming soon
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. LOCATION & INTERACTIVE DIRECTIONS */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#12161f]/80 border border-white/10 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C5A880]">
                <MapPin className="w-4 h-4" />
                <span>Central Ikeja Address</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Visit Us in Ikeja
              </h2>
              <p className="text-stone-300 text-sm font-medium">
                {HOTEL_INFO.address}
              </p>
              <p className="text-xs text-stone-400 leading-relaxed">
                {HOTEL_INFO.proximityNote}
              </p>

              <div className="pt-2 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-stone-200">
                  <Phone className="w-4 h-4 text-[#C5A880]" />
                  <a href={`tel:${HOTEL_INFO.phone}`} className="hover:underline font-semibold">
                    {HOTEL_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-emerald-400">
                  <MessageSquare className="w-4 h-4" />
                  <a href={getWhatsAppLink("Hello, I need directions to Ikeja Airport View.")} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    WhatsApp Directions: +{HOTEL_INFO.whatsapp}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-[#d4bc96]">
                  <Sparkles className="w-4 h-4 text-[#C5A880]" />
                  <a href={HOTEL_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    Instagram: {HOTEL_INFO.instagram}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 h-72 rounded-2xl overflow-hidden border border-white/10 shadow-lg relative bg-[#0e121a]">
              <iframe
                title="Ikeja Airport View Location Map"
                src="https://maps.google.com/maps?q=6+Olaide+Tomori+Street,+Off+Medical+Road,+Ikeja,+Lagos,+Nigeria&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale contrast-125 opacity-90 hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. FINAL BOOKING CTA */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-gradient-to-r from-[#C5A880] via-[#d4bc96] to-[#b39164] rounded-3xl p-8 sm:p-14 text-[#12161f] shadow-2xl text-center space-y-6">
          <div className="space-y-2 max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
              Book Your Stay in Ikeja Today
            </h2>
            <p className="text-[#12161f]/90 text-sm sm:text-base font-medium">
              Enjoy peaceful rooms, serviced apartments, 24-hour power supply, and rapid airport connectivity.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/book"
              className="bg-[#12161f] hover:bg-[#1a202c] text-white font-bold px-9 py-4 rounded-full text-base shadow-xl hover:scale-105 transition-all"
            >
              BOOK A ROOM
            </Link>
            <a
              href={`tel:${HOTEL_INFO.phone}`}
              className="bg-white/30 hover:bg-white/40 text-[#12161f] font-bold px-7 py-4 rounded-full text-base transition-colors flex items-center gap-2 border border-[#12161f]/20"
            >
              <Phone className="w-4 h-4" />
              <span>Call +234 916 001 0007</span>
            </a>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
