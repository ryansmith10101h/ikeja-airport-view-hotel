import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { 
  Users, 
  Maximize2, 
  Bed, 
  Plane, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Wifi, 
  Phone, 
  MessageSquare, 
  ArrowLeft,
  Calendar,
  Sparkles
} from "lucide-react";
import { ROOMS_DATA, HOTEL_INFO } from "@/lib/data/hotel-data";
import { formatNaira, formatUSD, getWhatsAppLink } from "@/lib/utils";

interface RoomDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return ROOMS_DATA.map((room) => ({
    slug: room.slug,
  }));
}

export async function generateMetadata({ params }: RoomDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const room = ROOMS_DATA.find((r) => r.slug === slug);
  if (!room) return { title: "Room Not Found" };

  return {
    title: `${room.name} | Ikeja Airport View Hotel Lagos`,
    description: room.description,
    openGraph: {
      title: `${room.name} | Ikeja Airport View`,
      description: room.tagline,
      images: [{ url: room.featuredImage }],
    },
  };
}

export default async function RoomDetailPage({ params }: RoomDetailPageProps) {
  const { slug } = await params;
  const room = ROOMS_DATA.find((r) => r.slug === slug);

  if (!room) {
    notFound();
  }

  return (
    <div className="pt-24 pb-20 space-y-12">
      {/* Top Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/rooms"
          className="inline-flex items-center gap-2 text-xs font-semibold text-stone-400 hover:text-brand-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Rooms &amp; Suites</span>
        </Link>
      </div>

      {/* Main Room Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Gallery & Details */}
          <div className="lg:col-span-8 space-y-8">
            {/* Header Title */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {room.airportView && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
                    <Plane className="w-3.5 h-3.5 text-brand-400" />
                    <span>Runway &amp; Airport View</span>
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-navy-900 border border-white/10 text-stone-300 text-xs font-medium">
                  {room.category} Class
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                {room.name}
              </h1>

              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                {room.tagline}
              </p>
            </div>

            {/* Photo Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 relative aspect-[16/9] rounded-2xl overflow-hidden bg-navy-950 border border-white/10">
                <Image
                  src={room.featuredImage}
                  alt={room.name}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 800px"
                  className="object-cover"
                />
              </div>
              {room.images.slice(1, 3).map((img, i) => (
                <div key={i} className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-navy-950 border border-white/10">
                  <Image
                    src={img}
                    alt={`${room.name} view ${i + 2}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {/* Key Specifications Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-navy-900/60 border border-white/10">
              <div className="space-y-1">
                <div className="text-xs text-stone-400 flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-brand-400" />
                  <span>Room Size</span>
                </div>
                <div className="text-sm font-bold text-white">{room.sizeSqM} m² / {Math.round(room.sizeSqM * 10.76)} sq ft</div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-stone-400 flex items-center gap-1.5">
                  <Bed className="w-3.5 h-3.5 text-brand-400" />
                  <span>Bedding</span>
                </div>
                <div className="text-sm font-bold text-white">{room.bedType}</div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-stone-400 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-brand-400" />
                  <span>Occupancy</span>
                </div>
                <div className="text-sm font-bold text-white">Up to {room.capacity.adults} Adults</div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-stone-400 flex items-center gap-1.5">
                  <Plane className="w-3.5 h-3.5 text-brand-400" />
                  <span>Airport Shuttle</span>
                </div>
                <div className="text-sm font-bold text-emerald-400">Complimentary</div>
              </div>
            </div>

            {/* Full Room Description */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-white">
                Room Overview &amp; Experience
              </h2>
              <p className="text-stone-300 text-sm leading-relaxed whitespace-pre-line">
                {room.description}
              </p>
            </div>

            {/* Full Amenities Checklist */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <h2 className="font-serif text-2xl font-bold text-white">
                Room Inclusions &amp; Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-navy-900/40 border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                    <span className="text-xs sm:text-sm text-stone-200">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Booking & Reservation Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-navy-900/90 border border-brand-500/30 rounded-3xl p-6 sm:p-7 shadow-luxury-dark space-y-6">
              <div className="space-y-1 pb-4 border-b border-white/10">
                <div className="text-xs text-stone-400">Price per night</div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-bold text-brand-400">
                    {formatNaira(room.pricePerNight)}
                  </span>
                  <span className="text-xs text-stone-400">/ night</span>
                </div>
                <div className="text-xs text-stone-400">
                  Approx. {formatUSD(room.priceUsd)} USD
                </div>
              </div>

              {/* Direct Booking Privilege Highlights */}
              <div className="space-y-2 text-xs text-stone-300">
                <div className="flex items-center gap-2 text-emerald-400 font-medium">
                  <Zap className="w-4 h-4" />
                  <span>24/7 Uninterrupted Clean Power Guaranteed</span>
                </div>
                <div className="flex items-center gap-2 text-brand-300">
                  <Plane className="w-4 h-4" />
                  <span>Free Chauffeur Shuttle to MMIA/MMA2</span>
                </div>
                <div className="flex items-center gap-2 text-stone-300">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>Pay on Arrival or Online Transfer</span>
                </div>
              </div>

              {/* Direct Booking Action */}
              <div className="space-y-3 pt-2">
                <Link
                  href={`/book?roomId=${room.id}`}
                  className="w-full bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-navy-950 font-bold py-3.5 px-4 rounded-xl text-sm shadow-glow transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve This Room Now</span>
                </Link>

                <a
                  href={getWhatsAppLink(`Hello Ikeja Airport View, I would like to reserve the ${room.name} (₦${room.pricePerNight.toLocaleString()}/night). Please assist me.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-medium py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Instant Booking via WhatsApp</span>
                </a>

                <a
                  href={`tel:${HOTEL_INFO.phone}`}
                  className="w-full bg-navy-950 hover:bg-navy-800 text-stone-300 border border-white/10 font-medium py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-400" />
                  <span>Call Front Desk: {HOTEL_INFO.phone}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 text-[11px] text-stone-400 text-center">
                Need customized corporate rates or airport day-use? Contact our reservations team directly 24/7.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
