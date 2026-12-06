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
      "Welcome to Ikeja Airport View Hotel & Apartments at 6 Olaide Tomori Street, Ikeja, Lagos.",
    image: HOTEL_IMAGES.exterior,
    alt: "Ikeja Airport View Hotel & Apartments exterior",
    start: 0.02,
    end: 0.11,
  },
  {
    id: "lobby",
    tag: "02 / RECEPTION & LOBBY",
    title: "Reception & Lobby",
    description:
      "Step inside to our 24-hour front desk and welcoming lobby, minutes from Computer Village and Ikeja Train Station.",
    image: HOTEL_IMAGES.lobby,
    alt: "Ikeja Airport View Hotel reception and lobby",
    start: 0.12,
    end: 0.22,
  },
  {
    id: "apartment",
    tag: "03 / APARTMENT",
    title: "Serviced Apartment",
    description:
      "Spacious Apartment (2 Guests • 1 Bed • 2 Bath — ₦95,000 / night) with living area, kitchenette, and 24-hour power supply.",
    image: HOTEL_IMAGES.apartment,
    alt: "Serviced Apartment at Ikeja Airport View Hotel",
    start: 0.23,
    end: 0.34,
  },
  {
    id: "airport-view-room",
    tag: "04 / AIRPORT VIEW ROOM",
    title: "Airport View Room",
    description:
      "Airport View Room (2 Guests • 1 Bed • 1 Bath — ₦85,000 / night) overlooking the Ikeja aviation corridor.",
    image: HOTEL_IMAGES.airportViewRoom,
    alt: "Airport View Room at Ikeja Airport View Hotel",
    start: 0.35,
    end: 0.45,
  },
  {
    id: "dulux-room",
    tag: "05 / DULUX ROOM",
    title: "Dulux Room",
    description:
      "Executive Dulux Room (1 Guest • 1 Bath — ₦70,000 / night) tailored for solo business stays and transit comfort.",
    image: HOTEL_IMAGES.duluxRoom,
    alt: "Dulux Room at Ikeja Airport View Hotel",
    start: 0.46,
    end: 0.56,
  },
  {
    id: "standard-room",
    tag: "06 / STANDARD ROOM",
    title: "Standard Room",
    description:
      "Comfortable Standard Room (2 Guests • Double Bed • 1 Bath) with air conditioning, free Wi-Fi, and 24-hour room service.",
    image: HOTEL_IMAGES.bedroom,
    alt: "Standard Room bedroom at Ikeja Airport View Hotel",
    start: 0.57,
    end: 0.67,
  },
  {
    id: "rooftop",
    tag: "07 / ROOFTOP LOUNGE & BAR",
    title: "Rooftop Lounge & Bar",
    description:
      "Soft drinks, wines, and beverages in a relaxed rooftop setting overlooking the local airport and Ikeja train station area.",
    image: HOTEL_IMAGES.rooftop,
    alt: "Rooftop Lounge and Bar at Ikeja Airport View Hotel",
    start: 0.68,
    end: 0.78,
  },
  {
    id: "conference",
    tag: "08 / CONFERENCE CENTRE",
    title: "Conference Centre",
    description:
      "Equipped meeting and event space accommodating up to 25 guests in central Ikeja.",
    image: HOTEL_IMAGES.conference,
    alt: "Conference Centre at Ikeja Airport View Hotel",
    start: 0.79,
    end: 0.89,
  },
  {
    id: "airport-proximity",
    tag: "09 / AIRPORT PROXIMITY",
    title: "Minutes From The Runway",
    description:
      "Approx. 1 km from the Local Airport and 3 km from Murtala Muhammed International Airport, with airport shuttle transfers on request.",
    image: HOTEL_IMAGES.airportView,
    alt: "Airport view near Ikeja Airport View Hotel",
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
          scrub: 0.65,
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

      // Opening Brand Lockup fades out gently on initial scroll
      if (heroTitleRef.current) {
        tl.fromTo(
          heroTitleRef.current,
          { opacity: 1, y: 0 },
          { opacity: 0, y: -28, duration: 0.06, ease: "power2.in" },
          0.02
        );
      }

      if (scrollCueRef.current) {
        tl.fromTo(
          scrollCueRef.current,
          { opacity: 1, y: 0 },
          { opacity: 0, y: 12, duration: 0.05, ease: "power1.in" },
          0.015
        );
      }

      // Full-bleed crossfade walkthrough across real hotel photographs
      PHOTO_CHAPTERS.forEach((chapter, idx) => {
        const slideEl = slideRefs.current[idx];
        const textEl = chapterRefs.current[idx];

        if (slideEl) {
          if (idx === 0) {
            tl.fromTo(
              slideEl,
              { opacity: 1, scale: 1 },
              { opacity: 1, scale: 1.04, duration: chapter.end, ease: "none" },
              0
            );
          } else {
            const fadeInDur = 0.04;
            const holdStart = chapter.start - 0.015;
            const holdDur = Math.max(0.03, chapter.end - (holdStart + fadeInDur));
            tl.fromTo(
              slideEl,
              { opacity: 0, scale: 1.06 },
              {
                opacity: 1,
                scale: 1.02,
                duration: fadeInDur,
                ease: "power2.out",
              },
              Math.max(0, holdStart)
            ).to(
              slideEl,
              { scale: 1.0, duration: holdDur, ease: "none" },
              Math.max(0, holdStart) + fadeInDur
            );
          }
        }

        if (textEl) {
          const fadeIn = 0.022;
          const fadeOut = 0.022;

          tl.fromTo(
            textEl,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: fadeIn, ease: "power2.out" },
            chapter.start
          );

          if (!chapter.showCta) {
            tl.to(
              textEl,
              { opacity: 0, y: -16, duration: fadeOut, ease: "power2.in" },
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
      aria-label="Ikeja Airport View Hotel Real Photo Showcase"
      className="relative h-[900vh] w-full bg-[#0b0e14] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Full-Bleed Real Hotel Photography (Exterior -> Lobby -> Apartments -> Rooms -> Rooftop -> Conference -> Airport) */}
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

        {/* Clean Subtle Legibility Vignette (keeps exterior bright & unobstructed) */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0b0e14]/85 via-transparent to-[#0b0e14]/35" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0b0e14]/65 via-transparent to-transparent" />

        {/* Opening Brand Lockup over Exterior */}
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
          <span className="text-[10px] uppercase tracking-[0.35em] text-stone-200/90">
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
