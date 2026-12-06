import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import HotelImage from "@/components/HotelImage";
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
  Sparkles,
  Building2
} from "lucide-react";
import { ROOMS_DATA, HOTEL_INFO } from "@/lib/data/hotel-data";
import { formatNaira, getWhatsAppLink } from "@/lib/utils";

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
    title: `${room.name} | Ikeja Airport View Apartment Hotel`,
    description: room.description,
    openGraph: {
      title: `${room.name} | Ikeja Airport View Apartment Hotel`,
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
      {/* Top Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/rooms"
          className="inline-flex items-center gap-2 text-xs font-semibold text-stone-400 hover:text-[#C5A880] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Rooms &amp; Apartments</span>
        </Link>
      </div>

      {/* Main Room Detail Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Gallery & Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {room.airportView && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-[#d4bc96] text-xs font-semibold">
                    <Plane className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span>Airport View</span>
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-[#12161f] border border-white/10 text-stone-300 text-xs font-medium">
                  {room.name}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                {room.name}
              </h1>

              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                {room.tagline}
              </p>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#0e121a] border border-white/10 shadow-lg">
                <HotelImage
                  src={room.featuredImage}
                  alt={room.name}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 800px"
                  className="object-cover"
                />
              </div>
              {room.images.slice(1, 3).map((img, i) => (
                <div key={i} className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0e121a] border border-white/10">
                  <HotelImage
                    src={img}
                    alt={`${room.name} photo ${i + 2}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {/* Room Key Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#12161f]/80 border border-white/10">
              <div className="space-y-1">
                <div className="text-xs text-stone-400 flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Room Size</span>
                </div>
                <div className="text-sm font-bold text-white">{room.sizeSqM} m²</div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-stone-400 flex items-center gap-1.5">
                  <Bed className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Bedding</span>
                </div>
                <div className="text-sm font-bold text-white">{room.bedType}</div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-stone-400 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Capacity</span>
                </div>
                <div className="text-sm font-bold text-white">Up to {room.capacity.adults} Guests</div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-stone-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Electricity</span>
                </div>
                <div className="text-sm font-bold text-emerald-400">24/7 Power</div>
              </div>
            </div>

            {/* Room Description */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-white">
                About this Accommodation
              </h2>
              <p className="text-stone-300 text-sm leading-relaxed whitespace-pre-line">
                {room.description}
              </p>
            </div>

            {/* Amenities Checklist */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <h2 className="font-serif text-2xl font-bold text-white">
                Amenities &amp; Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-[#12161f]/50 border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0" />
                    <span className="text-xs sm:text-sm text-stone-200">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Request Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-[#12161f]/90 border border-[#C5A880]/30 rounded-3xl p-6 sm:p-7 shadow-xl space-y-6">
              <div className="space-y-1 pb-4 border-b border-white/10">
                <div className="text-xs text-stone-400">Nightly Rate</div>
                <div className="flex items-baseline gap-2">
                  {room.pricePerNight !== null ? (
                    <>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-[#d4bc96]">
                        {formatNaira(room.pricePerNight)}
                      </span>
                      <span className="text-xs text-stone-400">/ night</span>
                    </>
                  ) : (
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-[#d4bc96]">
                      Rate on request
                    </span>
                  )}
                </div>
                <div className="text-xs text-stone-400">
                  {room.capacityLabel || `${room.capacity.adults} Guests`}
                </div>
              </div>

              <div className="space-y-2 text-xs text-stone-300">
                <div className="flex items-center gap-2 text-emerald-400 font-medium">
                  <Zap className="w-4 h-4" />
                  <span>24-Hour Power Supply &amp; Air Conditioning</span>
                </div>
                <div className="flex items-center gap-2 text-stone-300">
                  <Wifi className="w-4 h-4 text-blue-400" />
                  <span>Free Wi-Fi Included</span>
                </div>
                <div className="flex items-center gap-2 text-stone-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>24-Hour On-Site Security</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <Link
                  href={`/book?roomId=${room.id}`}
                  className="w-full bg-gradient-to-r from-[#C5A880] to-[#b39164] hover:from-[#d4bc96] hover:to-[#c5a880] text-[#12161f] font-bold py-3.5 px-4 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>REQUEST TO BOOK</span>
                </Link>

                <a
                  href={getWhatsAppLink(`Hello Ikeja Airport View Apartment Hotel, I would like to inquire about reserving the ${room.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-medium py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </a>

                <a
                  href={`tel:${HOTEL_INFO.phone}`}
                  className="w-full bg-[#0e121a] hover:bg-[#1a202c] text-stone-300 border border-white/10 font-medium py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Call Front Desk: {HOTEL_INFO.phone}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 text-[11px] text-stone-400 text-center">
                6 Olaide Tomori Street, Off Medical Road, Ikeja, Lagos
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Other Accommodations Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">More Options</span>
            <h2 className="font-serif text-2xl font-bold text-white">Other Rooms &amp; Suites</h2>
          </div>
          <Link href="/rooms" className="text-xs font-semibold text-[#d4bc96] hover:underline">
            View All Rooms &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {ROOMS_DATA.filter((r) => r.slug !== slug).slice(0, 3).map((otherRoom) => (
            <div
              key={otherRoom.id}
              className="bg-[#12161f]/80 rounded-2xl overflow-hidden border border-white/10 hover:border-[#C5A880]/40 transition-all p-4 space-y-3 shadow-lg flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0e121a]">
                  <HotelImage
                    src={otherRoom.featuredImage}
                    alt={otherRoom.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-serif text-base font-bold text-white">
                  <Link href={`/rooms/${otherRoom.slug}`} className="hover:text-[#d4bc96] transition-colors">
                    {otherRoom.name}
                  </Link>
                </h3>
                <p className="text-xs text-stone-400 line-clamp-2">{otherRoom.tagline}</p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#d4bc96] font-serif">
                    {otherRoom.pricePerNight !== null ? `${formatNaira(otherRoom.pricePerNight)} / night` : "Rate on request"}
                  </div>
                  <div className="text-[10px] text-stone-400">
                    {otherRoom.capacityLabel || `${otherRoom.capacity.adults} Guests`}
                  </div>
                </div>
                <Link
                  href={`/rooms/${otherRoom.slug}`}
                  className="text-xs text-stone-300 hover:text-white px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
