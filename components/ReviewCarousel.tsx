"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from "lucide-react";
import { Review } from "@/lib/types";

interface ReviewCarouselProps {
  reviews: Review[];
}

export default function ReviewCarousel({ reviews }: ReviewCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!reviews || reviews.length === 0) {
    return (
      <div className="text-center p-8 sm:p-12 rounded-3xl bg-[#12161f]/60 border border-white/10 max-w-2xl mx-auto space-y-2">
        <p className="text-stone-300 text-sm font-medium">
          Guest reviews coming soon
        </p>
      </div>
    );
  }

  const prev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? reviews.length - 1 : prevIndex - 1));
  };

  const next = () => {
    setCurrentIndex((prevIndex) => (prevIndex === reviews.length - 1 ? 0 : prevIndex + 1));
  };

  const current = reviews[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="bg-navy-900/70 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-luxury-dark backdrop-blur-md relative overflow-hidden">
        <Quote className="absolute top-6 right-6 w-16 h-16 text-white/5 pointer-events-none" />

        <div className="space-y-6">
          {/* Star Rating */}
          <div className="flex items-center gap-1.5">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 text-xs font-semibold text-brand-300">
              Guest Review
            </span>
          </div>

          {/* Testimonial Quote */}
          <p className="font-serif text-lg sm:text-2xl text-stone-100 italic leading-relaxed">
            &ldquo;{current.comment}&rdquo;
          </p>

          {/* Reviewer Details */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-base">
                  {current.guestName}
                </span>
                {current.verifiedStay && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified Guest</span>
                  </span>
                )}
              </div>
              <div className="text-xs text-stone-400">
                {current.guestLocation} • {current.roomStayed}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-stone-400">{current.source}</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={prev}
                  className="w-9 h-9 rounded-full bg-navy-950 border border-white/10 hover:border-brand-400 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={next}
                  className="w-9 h-9 rounded-full bg-navy-950 border border-white/10 hover:border-brand-400 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
