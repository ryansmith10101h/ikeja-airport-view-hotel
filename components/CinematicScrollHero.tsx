"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, MapPin } from "lucide-react";
import HotelImage from "@/components/HotelImage";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { HOTEL_IMAGES } from "@/lib/hotelMedia";
import { HOTEL_INFO } from "@/lib/data/hotel-data";

gsap.registerPlugin(ScrollTrigger);

interface PhotoChapter {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  start: number;
  end: number;
  showCta?: boolean;
}

const PHOTO_CHAPTERS: PhotoChapter[] = [
  {
    id: "exterior",
    tag: "01 / EXTERIOR & ENTRANCE",
    title: "Hotel Arrival",
    description:
      "Ikeja Airport View Hotel & Apartments on 6 Olaide Tomori Street, Ikeja, Lagos — welcoming guests steps from Medical Road.",
    image: HOTEL_IMAGES.exterior,
    alt: "Ikeja Airport View Hotel & Apartments exterior building",
    start: 0.02,
    end: 0.14,
  },
  {
    id: "lobby",
    tag: "02 / RECEPTION & LOBBY",
    title: "Reception & Lobby",
    description:
      "Calm hospitality reception with 24-hour front desk support, close to Computer Village and Ikeja Train Station.",
    image: HOTEL_IMAGES.lobby,
    alt: "Ikeja Airport View Hotel reception and lobby",
    start: 0.15,
    end: 0.27,
  },
  {
    id: "apartment",
    tag: "03 / APARTMENT",
    title: "Serviced Apartments",
    description:
      "Spacious Apartment (2 Guests • 1 Bed • 2 Bath — ₦95,000 / night) with private living area, kitchenette, and 24-hour power supply.",
    image: HOTEL_IMAGES.apartment,
    alt: "Serviced Apartment interior at Ikeja Airport View Hotel",
    start: 0.28,
    end: 0.4,
  },
  {
    id: "airport-view-room",
    tag: "04 / AIRPORT VIEW ROOM",
    title: "Airport View Room",
    description:
      "Comfortable Airport View Room (2 Guests • 1 Bed • 1 Bath — ₦85,000 / night) overlooking the Ikeja aviation corridor.",
    image: HOTEL_IMAGES.airportViewRoom,
    alt: "Airport View Room at Ikeja Airport View Hotel",
    start: 0.41,
    end: 0.53,
  },
  {
    id: "guest-rooms",
    tag: "05 / DULUX & STANDARD ROOMS",
    title: "Guest Bedrooms",
    description:
      "Well-appointed Dulux Room (1 Guest • 1 Bath — ₦70,000 / night) and Standard Room (2 Guests • Double Bed • 1 Bath).",
    image: HOTEL_IMAGES.duluxRoom,
    alt: "Dulux and Standard Guest Bedrooms at Ikeja Airport View Hotel",
    start: 0.54,
    end: 0.66,
  },
  {
    id: "rooftop",
    tag: "06 / ROOFTOP LOUNGE & BAR",
    title: "Rooftop Lounge & Bar",
    description:
      "Soft drinks, wines, and beverages in a relaxed rooftop setting overlooking the local airport and Ikeja train station area.",
    image: HOTEL_IMAGES.rooftop,
    alt: "Rooftop Lounge and Bar overlooking local airport and Ikeja train station",
    start: 0.67,
    end: 0.78,
  },
  {
    id: "conference",
    tag: "07 / CONFERENCE CENTRE",
    title: "Conference Centre",
    description:
      "Equipped meeting and event space accommodating up to 25 guests in central Ikeja.",
    image: HOTEL_IMAGES.conference,
    alt: "Conference Centre accommodating up to 25 guests",
    start: 0.79,
    end: 0.89,
  },
  {
    id: "airport-proximity",
    tag: "08 / AIRPORT PROXIMITY",
    title: "Minutes From The Runway",
    description:
      "Approx. 1 km from the Local Airport and 3 km from Murtala Muhammed International Airport, with airport shuttle transfers on request.",
    image: HOTEL_IMAGES.airportView,
    alt: "Airport proximity and runway view from Ikeja Airport View Hotel",
    start: 0.9,
    end: 1.0,
    showCta: true,
  },
];

export default function CinematicScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPercentRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [percent, setPercent] = useState(0);

  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.height = `${self.progress * 100}%`;
            }
            const rounded = Math.round(self.progress * 100);
            if (rounded !== lastPercentRef.current) {
              lastPercentRef.current = rounded;
              setPercent(rounded);
            }
          },
        },
      });

      // Opening Brand Lockup Fade Out
      if (heroTitleRef.current) {
        tl.fromTo(
          heroTitleRef.current,
          { opacity: 1, y: 0 },
          { opacity: 0, y: -32, duration: 0.08, ease: "power2.in" },
          0.02
        );
      }

      if (scrollCueRef.current) {
        tl.fromTo(
          scrollCueRef.current,
          { opacity: 1, y: 0 },
          { opacity: 0, y: 12, duration: 0.06, ease: "power1.in" },
          0.015
        );
      }

      // Crossfade Real Hotel Photography & Sync Narrative Captions
      PHOTO_CHAPTERS.forEach((chapter, idx) => {
        const slideEl = slideRefs.current[idx];
        const textEl = chapterRefs.current[idx];

        if (slideEl) {
          if (idx === 0) {
            tl.fromTo(
              slideEl,
              { opacity: 1, scale: 1 },
              { opacity: 1, scale: 1.05, duration: chapter.end, ease: "none" },
              0
            );
          } else {
            const transitionDuration = 0.05;
            const span = Math.max(0.06, chapter.end - chapter.start);
            tl.fromTo(
              slideEl,
              { opacity: 0, scale: 1.07 },
              {
                opacity: 1,
                scale: 1.02,
                duration: transitionDuration,
                ease: "power2.out",
              },
              Math.max(0, chapter.start - 0.02)
            ).to(
              slideEl,
              { scale: 1.0, duration: span, ease: "none" },
              chapter.start + transitionDuration - 0.02
            );
          }
        }

        if (textEl) {
          const fadeIn = 0.025;
          const fadeOut = 0.025;

          tl.fromTo(
            textEl,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: fadeIn, ease: "power2.out" },
            chapter.start
          );

          if (!chapter.showCta) {
            tl.to(
              textEl,
              { opacity: 0, y: -18, duration: fadeOut, ease: "power2.in" },
              chapter.end - fadeOut
            );
          }
        }
      });
    }, container);

    return () => gsapCtx.revert();
  }, []);

  const handleReserveClick = () => {
    scrollTo("#booking-section");
  };

  return (
    <section
      ref={containerRef}
      aria-label="Ikeja Airport View Hotel Photo Showcase"
      className="relative h-[850vh] w-full bg-[#0b0e14] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Stacked Full-Bleed Real Hotel Photography Layers */}
        {PHOTO_CHAPTERS.map((chapter, index) => (
          <div
            key={chapter.id}
            ref={(el) => {
              slideRefs.current[index] = el;
            }}
            className="absolute inset-0 h-full w-full will-change-transform"
            style={{ opacity: index === 0 ? 1 : 0, zIndex: index + 1 }}
          >
            <HotelImage
              src={chapter.image}
              alt={chapter.alt}
              fill
              priority={index < 2}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Cinematic Gradient Overlays for Editorial Legibility */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0b0e14]/90 via-[#0b0e14]/25 to-[#0b0e14]/50" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0b0e14]/75 via-[#0b0e14]/20 to-transparent" />

        {/* Opening Brand Lockup */}
        <div
          ref={heroTitleRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C5A880]/40 bg-[#0b0e14]/65 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-[#e8d7be] backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#C5A880]" />
            <span>{HOTEL_INFO.address}</span>
          </span>
          <h1 className="font-serif text-4xl font-semibold uppercase tracking-[0.18em] text-white drop-shadow-2xl sm:text-6xl md:text-7xl">
            IKEJA AIRPORT VIEW
          </h1>
          <p className="mt-4 text-xs uppercase tracking-[0.28em] text-[#d4bc96] md:text-sm">
            Hotel &amp; Apartments • {HOTEL_INFO.instagram}
          </p>
        </div>

        {/* Scroll Cue */}
        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-center"
        >
          <span className="text-[10px] uppercase tracking-[0.35em] text-stone-200/85">
            Scroll to Explore
          </span>
          <div className="h-8 w-[1px] bg-gradient-to-b from-[#d4bc96] to-transparent" />
        </div>

        {/* Bottom-Left Narrative Overlays */}
        {PHOTO_CHAPTERS.map((chapter, index) => (
          <div
            key={chapter.id}
            ref={(el) => {
              chapterRefs.current[index] = el;
            }}
            className="pointer-events-none absolute bottom-16 left-6 right-12 z-20 max-w-lg opacity-0 sm:left-10 md:bottom-20 md:left-16"
          >
            <span className="block font-mono text-[11px] uppercase tracking-[0.3em] text-[#d4bc96]">
              {chapter.tag}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white drop-shadow-lg sm:text-4xl md:text-5xl">
              {chapter.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-200/95 md:text-base">
              {chapter.description}
            </p>
            {chapter.showCta && (
              <button
                type="button"
                onClick={handleReserveClick}
                className="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4bc96] via-[#C5A880] to-[#b39164] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-[#12161f] shadow-xl transition hover:scale-105 hover:brightness-110"
              >
                <span>Reserve Your Stay</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}

        {/* Right-Edge Scroll Progress Rail */}
        <div
          className="pointer-events-none absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 md:flex"
          aria-hidden="true"
        >
          <div className="h-36 w-[2px] overflow-hidden rounded-full bg-white/20">
            <div
              ref={progressBarRef}
              className="w-full rounded-full bg-gradient-to-b from-white via-[#d4bc96] to-[#C5A880] shadow-[0_0_12px_rgba(212,188,150,0.85)]"
              style={{ height: "0%" }}
            />
          </div>
          <span className="font-mono text-[10px] text-white/80">{percent}%</span>
        </div>
      </div>
    </section>
  );
}
