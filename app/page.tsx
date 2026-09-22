import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Plane, 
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
  Award,
  ChevronDown
} from "lucide-react";
import BookingWidget from "@/components/BookingWidget";
import RoomCard from "@/components/RoomCard";
import AirportProximityBadge from "@/components/AirportProximityBadge";
import AmenitiesGrid from "@/components/AmenitiesGrid";
import ReviewCarousel from "@/components/ReviewCarousel";
import { HOTEL_INFO, ROOMS_DATA, REVIEWS_DATA, FAQS_DATA, MENU_ITEMS } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export default function HomePage() {
  const featuredRooms = ROOMS_DATA.slice(0, 3);
  const chefSpecialDishes = MENU_ITEMS.filter(item => item.isChefSpecial).slice(0, 3);

  return (
    <div className="space-y-20 sm:space-y-28">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Image with Dark Vignette */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85"
            alt="Ikeja Airport View Luxury Hotel Lagos"
            fill
            priority
            className="object-cover object-center brightness-[0.35]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-navy-950/40 to-navy-950" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900/80 border border-brand-500/30 text-brand-300 text-xs sm:text-sm font-medium backdrop-blur-md shadow-glow animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <Plane className="w-4 h-4 text-brand-400" />
            <span>3 Minutes from Murtala Muhammed Airport (MMIA &amp; MMA2)</span>
          </div>

          {/* Editorial Headline */}
          <div className="space-y-4">
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.15]">
              Unmatched Proximity. <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-400 to-brand-500">
                Acoustic Serenity
              </span>{" "}
              in Ikeja, Lagos.
            </h1>
            <p className="text-stone-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
              Boutique hospitality designed for international executives and transit travellers. Experience soundproof suites, 24/7 guaranteed power, complimentary chauffeur airport transfers, and rooftop runway dining.
            </p>
          </div>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-2 text-left">
            <div className="bg-navy-900/60 backdrop-blur-md border border-white/10 p-3 rounded-xl">
              <div className="text-xs text-brand-400 font-semibold">3 Minutes</div>
              <div className="text-[11px] text-stone-300">To MMIA Terminals</div>
            </div>
            <div className="bg-navy-900/60 backdrop-blur-md border border-white/10 p-3 rounded-xl">
              <div className="text-xs text-emerald-400 font-semibold">100% Unbroken</div>
              <div className="text-[11px] text-stone-300">24/7 Redundant Power</div>
            </div>
            <div className="bg-navy-900/60 backdrop-blur-md border border-white/10 p-3 rounded-xl">
              <div className="text-xs text-blue-400 font-semibold">Soundproof</div>
              <div className="text-[11px] text-stone-300">Acoustic Glazed Suites</div>
            </div>
            <div className="bg-navy-900/60 backdrop-blur-md border border-white/10 p-3 rounded-xl">
              <div className="text-xs text-brand-400 font-semibold">Free Shuttle</div>
              <div className="text-[11px] text-stone-300">Chauffeur Pick &amp; Drop</div>
            </div>
          </div>

          {/* Interactive Reservation Widget */}
          <div className="pt-4">
            <BookingWidget />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. AIRPORT PROXIMITY & LOCATION ADVANTAGE */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AirportProximityBadge />
      </section>

      {/* ========================================================================= */}
      {/* 3. SIGNATURE ROOMS & SUITES */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-400">
              Accommodations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Signature Rooms &amp; Suites
            </h2>
            <p className="text-stone-400 text-sm max-w-xl">
              Engineered with soundproof acoustic double-glazing, plush bedding, executive desks, and runway views.
            </p>
          </div>

          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors group self-start md:self-auto"
          >
            <span>View All 5 Room Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredRooms.map((room, idx) => (
            <RoomCard key={room.id} room={room} priority={idx === 0} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. THE NIGERIAN BUSINESS TRAVEL ADVANTAGE (CORE AMENITIES) */}
      {/* ========================================================================= */}
      <section className="bg-navy-900/40 border-y border-white/5 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-400">
              Why Executives Choose Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Engineered for Seamless Stays in Lagos
            </h2>
            <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
              We eliminate every common friction point of Lagos travel: no traffic delays, zero power disruptions, and pin-drop quiet sleep.
            </p>
          </div>

          <AmenitiesGrid />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. THE HORIZON ROOFTOP LOUNGE & RESTAURANT */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 border border-brand-500/20 rounded-3xl p-6 sm:p-12 shadow-luxury-dark relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-xs font-semibold text-brand-300">
                <Utensils className="w-3.5 h-3.5 text-brand-400" />
                <span>The Horizon Rooftop &amp; Grill</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                Authentic Nigerian Flavours with Panoramic Runway Views
              </h2>

              <p className="text-sm text-stone-300 leading-relaxed">
                Whether savouring our celebrated Fisherman Soup with pounded yam, enjoying sizzling charcoal-grilled Suya with a cold Nigerian Chapman, or dining on Continental ribeye steak, our rooftop terrace offers an unmatched sunset vantage over Lagos airport airspace.
              </p>

              {/* Chef's Highlights List */}
              <div className="space-y-3 pt-2">
                {chefSpecialDishes.map((dish) => (
                  <div key={dish.id} className="flex items-start gap-3 p-3 rounded-xl bg-navy-950/70 border border-white/5">
                    <Sparkles className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-white">{dish.name}</div>
                      <div className="text-xs text-stone-400">{dish.description}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/dining"
                  className="bg-brand-500 hover:bg-brand-400 text-navy-950 font-bold px-6 py-3 rounded-xl text-sm shadow-glow transition-all flex items-center gap-2"
                >
                  <span>Explore Full Dining Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppLink("Hello, I would like to reserve a table at The Horizon Rooftop Restaurant.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/5 hover:bg-white/10 text-stone-200 border border-white/10 px-5 py-3 rounded-xl text-sm font-medium transition-colors"
                >
                  Reserve Table on WhatsApp
                </a>
              </div>
            </div>

            {/* Right Images Collage */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
                  alt="Seafood Okro and Nigerian delicacy"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
                    alt="Grilled Suya Platter"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
                    alt="The Aviator Signature Cocktail"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. AIRPORT DAY-USE & TRANSIT PACKAGES */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-navy-900/70 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold">
              <Clock className="w-3.5 h-3.5" />
              <span>Flight Connection Layover Service</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Have a 5 to 10 Hour Layover at Lagos Airport?
            </h3>
            <p className="text-sm text-stone-300 leading-relaxed">
              Don&apos;t spend hours waiting in airport terminal seats. Enjoy our flexible 6-hour and 10-hour Day-Use packages with high-pressure hot shower, orthopaedic bed rest, high-speed WiFi, and guaranteed airport chauffeur shuttle back for your boarding.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Link
              href="/airport-transit"
              className="bg-brand-500 hover:bg-brand-400 text-navy-950 font-bold px-6 py-3 rounded-xl text-sm shadow-glow text-center transition-all"
            >
              View Transit Day-Rates
            </Link>
            <a
              href={getWhatsAppLink("Hello, I have a flight layover in Lagos and want to book a Transit Day-Use room.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-navy-800 hover:bg-navy-700 text-stone-200 border border-white/10 px-5 py-3 rounded-xl text-sm font-medium text-center transition-colors"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. VERIFIED GUEST TESTIMONIALS */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-400">
            Guest Experiences
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Trusted by Global &amp; Nigerian Executives
          </h2>
        </div>

        <ReviewCarousel reviews={REVIEWS_DATA} />
      </section>

      {/* ========================================================================= */}
      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      {/* ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-400">
            Guest Inquiries
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-stone-400 text-sm">
            Everything you need to know about your arrival, stay, airport transfers, and facilities.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS_DATA.slice(0, 5).map((faq, index) => (
            <details
              key={index}
              className="group bg-navy-900/60 border border-white/10 rounded-2xl p-5 sm:p-6 transition-all duration-200 open:border-brand-500/40 open:bg-navy-900/90"
            >
              <summary className="flex items-center justify-between cursor-pointer list-none text-base font-bold text-white group-hover:text-brand-300">
                <span>{faq.question}</span>
                <ChevronDown className="w-5 h-5 text-brand-400 group-open:rotate-180 transition-transform duration-200 shrink-0 ml-4" />
              </summary>
              <p className="mt-3 text-sm text-stone-300 leading-relaxed border-t border-white/5 pt-3">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. BOTTOM DIRECT CTA BANNER */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-gradient-to-r from-brand-600 via-brand-500 to-brand-700 rounded-3xl p-8 sm:p-14 text-navy-950 shadow-glow relative overflow-hidden text-center space-y-6">
          <div className="space-y-2 max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
              Reserve Your Lagos Airport Stay
            </h2>
            <p className="text-navy-900 text-sm sm:text-base font-medium">
              Book directly with us for guaranteed best rates, complimentary airport chauffeur pickup, and flexible cancellation.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/book"
              className="bg-navy-950 hover:bg-navy-900 text-white font-bold px-8 py-4 rounded-xl text-base shadow-2xl hover:scale-105 transition-all"
            >
              Check Availability &amp; Book Direct
            </Link>
            <a
              href={`tel:${HOTEL_INFO.phone}`}
              className="bg-white/20 hover:bg-white/30 text-navy-950 font-bold border border-navy-950/20 px-6 py-4 rounded-xl text-base transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Front Desk</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
