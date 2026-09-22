import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Users, Maximize2, Bed, Plane, ArrowRight, ShieldCheck } from "lucide-react";
import { Room } from "@/lib/types";
import { formatNaira, formatUSD } from "@/lib/utils";

interface RoomCardProps {
  room: Room;
  priority?: boolean;
}

export default function RoomCard({ room, priority = false }: RoomCardProps) {
  return (
    <div className="group bg-navy-900/60 rounded-2xl overflow-hidden border border-white/10 hover:border-brand-500/40 transition-all duration-300 shadow-luxury-dark hover:shadow-glow flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-navy-950">
        <Image
          src={room.featuredImage}
          alt={room.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {room.airportView ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950/90 backdrop-blur-md border border-brand-400/40 text-xs font-semibold text-brand-300 shadow-md">
              <Plane className="w-3.5 h-3.5 text-brand-400" />
              <span>Runway View</span>
            </span>
          ) : (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-navy-950/80 backdrop-blur-md border border-white/10 text-xs font-medium text-stone-300">
              {room.category}
            </span>
          )}

          {room.isFeatured && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-brand-500 text-navy-950 text-xs font-bold shadow-glow">
              Popular
            </span>
          )}
        </div>

        {/* Bottom Image Overlay Details */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-stone-300">
          <div className="flex items-center gap-3 bg-navy-950/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-brand-400" />
              <span>{room.capacity.adults} Guests</span>
            </span>
            <span className="w-1 h-1 rounded-full bg-stone-500" />
            <span className="flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5 text-brand-400" />
              <span>{room.sizeSqM} m²</span>
            </span>
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-brand-400 font-medium">
            <Bed className="w-3.5 h-3.5" />
            <span>{room.bedType}</span>
          </div>

          <h3 className="font-serif text-xl font-bold text-white group-hover:text-brand-300 transition-colors">
            <Link href={`/rooms/${room.slug}`}>
              {room.name}
            </Link>
          </h3>

          <p className="text-xs sm:text-sm text-stone-400 line-clamp-2 leading-relaxed">
            {room.tagline || room.description}
          </p>

          {/* Key Amenities Preview */}
          <div className="pt-2 flex flex-wrap gap-1.5">
            {room.features.slice(0, 3).map((feature, idx) => (
              <span 
                key={idx} 
                className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/5 border border-white/5 text-stone-300"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-4 border-t border-white/10 flex items-end justify-between gap-3">
          <div>
            <div className="text-[11px] text-stone-400">Starting from</div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl font-bold text-brand-400 font-serif">
                {formatNaira(room.pricePerNight)}
              </span>
              <span className="text-xs text-stone-400">/ night</span>
            </div>
            {room.originalPrice && (
              <div className="text-[11px] text-stone-500 line-through">
                {formatNaira(room.originalPrice)}
              </div>
            )}
            <div className="text-[10px] text-stone-400">
              Approx. {formatUSD(room.priceUsd)} USD
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/rooms/${room.slug}`}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-stone-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            >
              Details
            </Link>
            <Link
              href={`/book?roomId=${room.id}`}
              className="px-4 py-2 rounded-xl text-xs font-bold text-navy-950 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 shadow-glow transition-all flex items-center gap-1 hover:scale-105"
            >
              <span>Book</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
