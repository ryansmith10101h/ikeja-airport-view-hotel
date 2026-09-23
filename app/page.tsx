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
  Sun
} from "lucide-react";
import BookingWidget from "@/components/BookingWidget";
import RoomCard from "@/components/RoomCard";
import ReviewCarousel from "@/components/ReviewCarousel";
import { HOTEL_INFO, ROOMS_DATA, REVIEWS_DATA, FAQS_DATA, MENU_ITEMS, AMENITIES_LIST } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export default function HomePage() {
  const rooms = ROOMS_DATA;
  const popularDishes = MENU_ITEMS.slice(0, 3);

  const proximityHighlights = [
    {
      title: "Murtala Muhammed Airport (MMIA & MMA2)",
      distance: "Convenient Drive",
      desc: "Avoid stressful cross-city traffic with fast airport connectivity for early morning or late-night flights.",
      icon: <Plane className="w-5 h-5 text-[#C5A880]" />,
    },
    {
      title: "Ikeja Business District & Computer Village",
      distance: "Walking Distance",
      desc: "Located off Medical Road, enjoy immediate walking proximity to major tech and commercial centers.",
      icon: <Building2 className="w-5 h-5 text-[#C5A880]" />,
    },
    {
      title: "Ikeja GRA & Ikeja City Mall (ICM)",
      distance: "5-8 Minutes",
      desc: "Quick access to upscale dining, cinema, retail shopping, and corporate headquarters in Ikeja GRA.",
      icon: <Compass className="w-5 h-5 text-[#C5A880]" />,
    },
  ];

  return (
    <div className="space-y-20 sm:space-y-28">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Full-width Premium Hotel Photography Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85"
            alt="Ikeja Airport View Apartment Hotel Lagos"
            fill
            priority
            className="object-cover object-center brightness-[0.38]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-[#0b0e14]/60 to-[#0b0e14]/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0b0e14]/30 to-[#0b0e14]" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          {/* Subtle Location Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#12161f]/85 border border-[#C5A880]/30 text-[#d4bc96] text-xs sm:text-sm font-medium backdrop-blur-md shadow-md animate-fade-in">
            <MapPin className="w-4 h-4 text-[#C5A880]" />
            <span>6 Olaide Tomori Street, Off Medical Road, Ikeja, Lagos</span>
          </div>

          {/* Headline communicating comfort + location */}
          <div className="space-y-4">
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.18]">
              Your Comfortable Stay in the <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8d7be] via-[#d4bc96] to-[#C5A880]">
                Heart of Ikeja.
              </span>
            </h1>
            <p className="text-stone-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
              Comfortable accommodation with the convenience of Ikeja and effortless airport access. Designed for business executives, tourists, families, and short-stay travellers seeking a restful home-away-from-home.
            </p>
          </div>

          {/* Primary & Secondary Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <Link
              href="/book"
              className="bg-gradient-to-r from-[#C5A880] to-[#b39164] hover:from-[#d4bc96] hover:to-[#c5a880] text-[#12161f] font-bold px-8 py-3.5 rounded-full text-sm sm:text-base shadow-lg hover:scale-105 transition-all"
            >
              BOOK A ROOM
            </Link>
            <Link
              href="/rooms"
              className="bg-[#1a202c]/80 hover:bg-[#252d3d] text-stone-200 border border-white/15 font-semibold px-7 py-3.5 rounded-full text-sm sm:text-base transition-colors"
            >
              EXPLORE ROOMS
            </Link>
          </div>

          {/* Compact Booking / Search Panel */}
          <div className="pt-6">
            <BookingWidget />
          </div>
        </div>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                    {item.icon === "Plane" && <Plane className="w-5 h-5" />}
                    {item.icon === "Zap" && <Zap className="w-5 h-5 text-amber-400" />}
                    {item.icon === "ShieldCheck" && <ShieldCheck className="w-5 h-5 text-emerald-400" />}
                    {item.icon === "Wifi" && <Wifi className="w-5 h-5 text-blue-400" />}
                    {item.icon === "Utensils" && <Utensils className="w-5 h-5 text-rose-400" />}
                    {item.icon === "VolumeX" && <ShieldCheck className="w-5 h-5 text-purple-400" />}
                    {item.icon === "Home" && <Home className="w-5 h-5 text-[#C5A880]" />}
                    {item.icon === "Clock" && <Clock className="w-5 h-5 text-cyan-400" />}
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
      {/* 5. ROOFTOP EXPERIENCE */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#12161f] via-[#0e121a] to-[#12161f] border border-[#C5A880]/30 rounded-3xl p-6 sm:p-12 shadow-2xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-xs font-semibold text-[#d4bc96]">
                <Sun className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Rooftop Lounge &amp; Terrace</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                Relax Above the City Buzz
              </h2>

              <p className="text-sm text-stone-300 leading-relaxed">
                Unwind on our open-air rooftop terrace after a busy day in Ikeja or a long flight into Lagos. Enjoy cool evening breezes, refreshing drinks, signature Chapman mocktails, and a calm atmosphere with panoramic views over the surrounding urban skyline.
              </p>

              <div className="space-y-2 pt-1 text-xs text-stone-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
                  <span>Open-air seating with comfortable lounge arrangements</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
                  <span>Chilled beverages, freshly grilled snacks, and cocktails</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
                  <span>Ideal setting for intimate conversations &amp; quiet evenings</span>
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
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
                alt="Rooftop terrace and lounge at Ikeja Airport View"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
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
            Restaurant &amp; In-Room Dining
          </span>
          <h2 className="font-serif text-3xl font-bold text-white">
            Freshly Prepared Meals
          </h2>
          <p className="text-stone-300 text-sm">
            Enjoy delicious Nigerian heritage dishes, breakfast classics, pepper soups, and light bites prepared freshly to order.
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
                  <h3 className="font-serif text-base font-bold text-white">{item.name}</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. GUEST TESTIMONIALS */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">
            Guest Feedback
          </span>
          <h2 className="font-serif text-3xl font-bold text-white">
            What Our Guests Say
          </h2>
        </div>

        <ReviewCarousel reviews={REVIEWS_DATA} />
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
                Conveniently located off Medical Road, our apartment hotel offers quick connections to the airport, Allen Avenue, Awolowo Way, and Ikeja GRA.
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
              </div>
            </div>

            <div className="lg:col-span-7 h-72 rounded-2xl overflow-hidden border border-white/10 shadow-lg relative bg-[#0e121a]">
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
              Enjoy peaceful rooms, serviced apartments, 24/7 power, and rapid airport connectivity.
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
  );
}
