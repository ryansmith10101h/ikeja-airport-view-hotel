"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ChevronDown, MapPin } from "lucide-react";
import HotelImage from "@/components/HotelImage";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { HOTEL_IMAGES, getHotelImageFallback } from "@/lib/hotelMedia";
import { HOTEL_INFO } from "@/lib/data/hotel-data";

gsap.registerPlugin(ScrollTrigger);

interface WalkthroughScene {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  start: number;
  end: number;
  scaleFrom: number;
  scaleTo: number;
  panXFrom: number;
  panXTo: number;
  panYFrom: number;
  panYTo: number;
  showCta?: boolean;
}

const SCENES: WalkthroughScene[] = [
  {
    id: "exterior",
    tag: "01 / EXTERIOR & ENTRANCE",
    title: "Hotel Arrival",
    description:
      "Approach Ikeja Airport View Hotel & Apartments at 6 Olaide Tomori Street, Ikeja, Lagos.",
    image: HOTEL_IMAGES.exterior,
    alt: "Ikeja Airport View Hotel & Apartments exterior",
    start: 0.0,
    end: 0.12,
    scaleFrom: 1.0,
    scaleTo: 1.52,
    panXFrom: 0,
    panXTo: 0.01,
    panYFrom: 0,
    panYTo: 0.025,
  },
  {
    id: "lobby",
    tag: "02 / RECEPTION & LOBBY",
    title: "Reception & Lobby",
    description:
      "Enter our 24-hour reception and welcoming lobby, minutes from Computer Village and Ikeja Train Station.",
    image: HOTEL_IMAGES.lobby,
    alt: "Ikeja Airport View Hotel reception and lobby",
    start: 0.12,
    end: 0.24,
    scaleFrom: 0.96,
    scaleTo: 1.44,
    panXFrom: -0.025,
    panXTo: 0.025,
    panYFrom: 0.01,
    panYTo: -0.01,
  },
  {
    id: "apartment",
    tag: "03 / APARTMENT",
    title: "Serviced Apartment",
    description:
      "Walk into our spacious Apartment (2 Guests • 1 Bed • 2 Bath — ₦95,000 / night) with living room and kitchenette.",
    image: HOTEL_IMAGES.apartment,
    alt: "Serviced Apartment at Ikeja Airport View Hotel",
    start: 0.24,
    end: 0.36,
    scaleFrom: 0.96,
    scaleTo: 1.45,
    panXFrom: 0.025,
    panXTo: -0.025,
    panYFrom: 0.015,
    panYTo: -0.01,
  },
  {
    id: "airport-view-room",
    tag: "04 / AIRPORT VIEW ROOM",
    title: "Airport View Room",
    description:
      "Step inside the Airport View Room (2 Guests • 1 Bed • 1 Bath — ₦85,000 / night) overlooking the aviation corridor.",
    image: HOTEL_IMAGES.airportViewRoom,
    alt: "Airport View Room at Ikeja Airport View Hotel",
    start: 0.36,
    end: 0.48,
    scaleFrom: 0.96,
    scaleTo: 1.44,
    panXFrom: -0.02,
    panXTo: 0.02,
    panYFrom: 0.01,
    panYTo: -0.02,
  },
  {
    id: "dulux-room",
    tag: "05 / DULUX ROOM",
    title: "Dulux Room",
    description:
      "Explore the Dulux Room (1 Guest • 1 Bath — ₦70,000 / night) designed for quiet business stays and layovers.",
    image: HOTEL_IMAGES.duluxRoom,
    alt: "Dulux Room at Ikeja Airport View Hotel",
    start: 0.48,
    end: 0.6,
    scaleFrom: 0.96,
    scaleTo: 1.44,
    panXFrom: 0.025,
    panXTo: -0.02,
    panYFrom: -0.01,
    panYTo: 0.015,
  },
  {
    id: "standard-room",
    tag: "06 / STANDARD ROOM",
    title: "Standard Room",
    description:
      "Continue into the Standard Room (2 Guests • Double Bed • 1 Bath) with 24-hour power supply and free Wi-Fi.",
    image: HOTEL_IMAGES.bedroom,
    alt: "Standard Room bedroom at Ikeja Airport View Hotel",
    start: 0.6,
    end: 0.72,
    scaleFrom: 0.96,
    scaleTo: 1.44,
    panXFrom: -0.025,
    panXTo: 0.02,
    panYFrom: 0.01,
    panYTo: -0.015,
  },
  {
    id: "rooftop",
    tag: "07 / ROOFTOP LOUNGE & BAR",
    title: "Rooftop Lounge & Bar",
    description:
      "Step up to our open-air Rooftop Lounge & Bar for drinks and wines overlooking the local airport and train station.",
    image: HOTEL_IMAGES.rooftop,
    alt: "Rooftop Lounge and Bar at Ikeja Airport View Hotel",
    start: 0.72,
    end: 0.83,
    scaleFrom: 0.96,
    scaleTo: 1.42,
    panXFrom: -0.02,
    panXTo: 0.025,
    panYFrom: 0.02,
    panYTo: -0.02,
  },
  {
    id: "conference",
    tag: "08 / CONFERENCE CENTRE",
    title: "Conference Centre",
    description:
      "Equipped meeting and event space accommodating up to 25 guests right in central Ikeja.",
    image: HOTEL_IMAGES.conference,
    alt: "Conference Centre at Ikeja Airport View Hotel",
    start: 0.83,
    end: 0.92,
    scaleFrom: 0.96,
    scaleTo: 1.4,
    panXFrom: 0.025,
    panXTo: -0.02,
    panYFrom: 0,
    panYTo: -0.01,
  },
  {
    id: "airport-proximity",
    tag: "09 / AIRPORT PROXIMITY",
    title: "Minutes From The Runway",
    description:
      "Approx. 1 km from the Local Airport and 3 km from Murtala Muhammed International Airport, with shuttle transfers on request.",
    image: HOTEL_IMAGES.airportView,
    alt: "Airport view near Ikeja Airport View Hotel",
    start: 0.92,
    end: 1.0,
    scaleFrom: 0.98,
    scaleTo: 1.24,
    panXFrom: -0.015,
    panXTo: 0.015,
    panYFrom: 0.01,
    panYTo: -0.015,
    showCta: true,
  },
];

function drawCoverPhoto(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  scale: number,
  panX: number,
  panY: number,
  alpha: number
) {
  if (!img || !img.complete || img.naturalWidth === 0) return;

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const viewRatio = width / height;

  let drawW = width;
  let drawH = height;
  if (viewRatio > imgRatio) {
    drawH = width / imgRatio;
  } else {
    drawW = height * imgRatio;
  }

  // Ensure scale never exposes background edges even during pan
  const safeScale = Math.max(scale, 1.06);
  drawW *= safeScale;
  drawH *= safeScale;

  const maxOffsetX = Math.max(0, (drawW - width) / 2);
  const maxOffsetY = Math.max(0, (drawH - height) / 2);

  const offsetX =
    (width - drawW) / 2 +
    Math.max(-maxOffsetX, Math.min(maxOffsetX, panX * width));
  const offsetY =
    (height - drawH) / 2 +
    Math.max(-maxOffsetY, Math.min(maxOffsetY, panY * height));

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  ctx.restore();
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function CinematicScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastPercentRef = useRef(0);
  const lastActiveIdxRef = useRef(0);

  const [percent, setPercent] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);

  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isDestroyed = false;
    const loadedImages: HTMLImageElement[] = [];
    const targetProgress = { value: 0 };
    let smoothedProgress = 0;
    let rafId: number | null = null;

    // Preload all real hotel photographs (local first, fallback URL on error)
    SCENES.forEach((scene, i) => {
      const img = new Image();
      let triedFallback = false;
      img.onload = () => {
        if (isDestroyed) return;
        if (i === 0) setCanvasReady(true);
      };
      img.onerror = () => {
        if (isDestroyed || triedFallback) return;
        triedFallback = true;
        img.src = getHotelImageFallback(scene.image);
      };
      img.src = scene.image;
      loadedImages[i] = img;
    });

    const renderWalkthrough = () => {
      if (isDestroyed) return;

      // Smooth inertial chase toward actual scroll position; pauses cleanly when stopped
      const diff = targetProgress.value - smoothedProgress;
      if (Math.abs(diff) > 0.0001) {
        smoothedProgress += diff * 0.14;
      } else {
        smoothedProgress = targetProgress.value;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      const p = Math.max(0, Math.min(1, smoothedProgress));

      // Determine active scene
      let currentIdx = SCENES.findIndex((s) => p >= s.start && p <= s.end);
      if (currentIdx === -1) currentIdx = SCENES.length - 1;

      if (currentIdx !== lastActiveIdxRef.current) {
        lastActiveIdxRef.current = currentIdx;
        setActiveIndex(currentIdx);
      }

      const scene = SCENES[currentIdx];
      const span = Math.max(0.01, scene.end - scene.start);
      const localT = Math.max(0, Math.min(1, (p - scene.start) / span));

      // Continuous forward dolly + pan inside current room
      const currentScale =
        scene.scaleFrom + (scene.scaleTo - scene.scaleFrom) * localT;
      const currentPanX =
        scene.panXFrom + (scene.panXTo - scene.panXFrom) * localT;
      const currentPanY =
        scene.panYFrom + (scene.panYTo - scene.panYFrom) * localT;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#0b0e14";
      ctx.fillRect(0, 0, width, height);

      const currentImg = loadedImages[currentIdx];
      const hasNext = currentIdx < SCENES.length - 1;
      const transitionStart = 0.68; // Last 32% of scene: walk out of this room into the next

      if (hasNext && localT > transitionStart) {
        const transT = easeInOutCubic(
          (localT - transitionStart) / (1 - transitionStart)
        );
        const nextScene = SCENES[currentIdx + 1];
        const nextImg = loadedImages[currentIdx + 1];

        // Outgoing room rushes past camera as you step through doorway
        const outgoingSurgeScale = currentScale + transT * 0.36;
        drawCoverPhoto(
          ctx,
          currentImg,
          width,
          height,
          outgoingSurgeScale,
          currentPanX,
          currentPanY,
          1
        );

        // Incoming room glides forward as you enter it
        const incomingScale =
          nextScene.scaleFrom + (1.06 - nextScene.scaleFrom) * transT;
        drawCoverPhoto(
          ctx,
          nextImg,
          width,
          height,
          incomingScale,
          nextScene.panXFrom,
          nextScene.panYFrom,
          transT
        );

        // Subtle warm doorway light bloom during room entry
        const bloomAlpha = Math.sin(transT * Math.PI) * 0.14;
        if (bloomAlpha > 0.005) {
          const grad = ctx.createRadialGradient(
            width / 2,
            height / 2,
            width * 0.04,
            width / 2,
            height / 2,
            Math.max(width, height) * 0.65
          );
          grad.addColorStop(0, `rgba(255, 236, 198, ${bloomAlpha})`);
          grad.addColorStop(1, "rgba(11, 14, 20, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);
        }
      } else {
        drawCoverPhoto(
          ctx,
          currentImg,
          width,
          height,
          currentScale,
          currentPanX,
          currentPanY,
          1
        );
      }

      ctx.restore();
      rafId = requestAnimationFrame(renderWalkthrough);
    };

    rafId = requestAnimationFrame(renderWalkthrough);

    // GSAP ScrollTrigger syncs scroll progress + editorial overlays
    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            targetProgress.value = self.progress;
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

      // Lock timeline total duration to [0, 1] so chapter timestamps match scroll progress 1:1
      tl.set({}, {}, 1);

      // Opening Brand Lockup fades out gently once user starts walking in
      if (heroTitleRef.current) {
        tl.fromTo(
          heroTitleRef.current,
          { opacity: 1, y: 0, scale: 1 },
          { opacity: 0, y: -28, scale: 1.04, duration: 0.055, ease: "power2.in" },
          0.015
        );
      }

      if (scrollCueRef.current) {
        tl.fromTo(
          scrollCueRef.current,
          { opacity: 1, y: 0 },
          { opacity: 0, y: 12, duration: 0.04, ease: "power1.in" },
          0.01
        );
      }

      // Sync narrative text blocks with each room along the walk
      SCENES.forEach((scene, idx) => {
        const textEl = chapterRefs.current[idx];
        if (!textEl) return;

        const fadeInStart = idx === 0 ? 0.035 : scene.start + 0.012;
        const fadeInDur = 0.022;
        const fadeOutDur = 0.022;

        tl.fromTo(
          textEl,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: fadeInDur, ease: "power2.out" },
          fadeInStart
        );

        if (!scene.showCta) {
          tl.to(
            textEl,
            { opacity: 0, y: -16, duration: fadeOutDur, ease: "power2.in" },
            scene.end - fadeOutDur
          );
        }
      });
    }, container);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      isDestroyed = true;
      window.clearTimeout(refreshTimer);
      if (rafId !== null) cancelAnimationFrame(rafId);
      gsapCtx.revert();
    };
  }, []);

  const handleReserveClick = () => {
    scrollTo("#booking-section");
  };

  const handleJumpToScene = (sceneStart: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollable = container.offsetHeight - window.innerHeight;
    const targetY = containerTop + scrollable * Math.min(0.98, sceneStart + 0.03);
    scrollTo(targetY, 0);
  };

  return (
    <section
      ref={containerRef}
      aria-label="Ikeja Airport View Hotel Guided Scroll Walkthrough"
      className="relative h-[1150vh] w-full bg-[#0b0e14] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Instant 0ms First-Paint Exterior Backdrop while Canvas Initializes */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            canvasReady ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <HotelImage
            src={HOTEL_IMAGES.exterior}
            alt="Ikeja Airport View Hotel & Apartments exterior"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Continuous 60fps Scroll-Driven Video-Style Walkthrough Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />

        {/* Subtle Editorial Legibility Vignette */}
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
            Scroll to Enter
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[#d4bc96]" />
        </div>

        {/* Bottom-Left Narrative Overlays */}
        {SCENES.map((scene, index) => (
          <div
            key={scene.id}
            ref={(el) => {
              chapterRefs.current[index] = el;
            }}
            className="pointer-events-none absolute bottom-16 left-6 right-12 z-20 max-w-lg opacity-0 sm:left-10 md:bottom-20 md:left-16"
          >
            <span className="block font-mono text-[11px] uppercase tracking-[0.3em] text-[#d4bc96]">
              {scene.tag}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white drop-shadow-lg sm:text-4xl md:text-5xl">
              {scene.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-200/95 md:text-base">
              {scene.description}
            </p>
            {scene.showCta && (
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

        {/* Right-Edge Interactive Room Stepper & Progress Rail */}
        <div className="absolute right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex">
          <div className="flex flex-col items-end gap-1.5">
            {SCENES.map((scene, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleJumpToScene(scene.start)}
                  className={`group flex items-center gap-2 text-[10px] uppercase tracking-widest transition-all ${
                    isActive
                      ? "font-bold text-[#d4bc96]"
                      : "text-white/40 hover:text-white/80"
                  }`}
                >
                  <span
                    className={`hidden transition-opacity lg:inline ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {scene.title}
                  </span>
                  <span
                    className={`block rounded-full transition-all ${
                      isActive
                        ? "h-2 w-5 bg-[#d4bc96] shadow-[0_0_8px_rgba(212,188,150,0.8)]"
                        : "h-1.5 w-1.5 bg-white/30 group-hover:bg-white/70"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-1.5 pt-2">
            <div className="h-24 w-[2px] overflow-hidden rounded-full bg-white/20">
              <div
                ref={progressBarRef}
                className="w-full rounded-full bg-gradient-to-b from-white via-[#d4bc96] to-[#C5A880] shadow-[0_0_12px_rgba(212,188,150,0.85)]"
                style={{ height: "0%" }}
              />
            </div>
            <span className="font-mono text-[10px] text-white/80">{percent}%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
