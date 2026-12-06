"use client";

import React, { useState } from "react";
import { Camera, Sparkles, Building2 } from "lucide-react";
import HotelImage from "@/components/HotelImage";
import { HOTEL_IMAGES } from "@/lib/hotelMedia";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const galleryItems = [
    {
      title: "Standard Room - Double Bed & Workstation",
      category: "Rooms & Suites",
      src: HOTEL_IMAGES.bedroom,
    },
    {
      title: "Dulux Room",
      category: "Rooms & Suites",
      src: HOTEL_IMAGES.duluxRoom,
    },
    {
      title: "Airport View Room - Aviation Corridor Vista",
      category: "Rooms & Suites",
      src: HOTEL_IMAGES.airportViewRoom,
    },
    {
      title: "Apartment - Private Living & Kitchenette",
      category: "Rooms & Suites",
      src: HOTEL_IMAGES.apartment,
    },
    {
      title: "Conference Centre (Up to 25 Guests)",
      category: "Facilities",
      src: HOTEL_IMAGES.conference,
    },
    {
      title: "Rooftop Lounge & Bar",
      category: "Dining & Rooftop",
      src: HOTEL_IMAGES.rooftop,
    },
    {
      title: "Authentic Smoked Party Jollof & Grilled Chicken",
      category: "Dining & Rooftop",
      src: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Ikeja Charcoal Suya & Grills Platter",
      category: "Dining & Rooftop",
      src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "24-Hour Front Desk & Lobby Area",
      category: "Facilities",
      src: HOTEL_IMAGES.lobby,
    },
    {
      title: "Airport Proximity View",
      category: "Facilities",
      src: HOTEL_IMAGES.airportView,
    },
    {
      title: "Hotel Building & Exterior",
      category: "Facilities",
      src: HOTEL_IMAGES.exterior,
    },
    {
      title: "Signature Chapman & Tropical Mocktails",
      category: "Dining & Rooftop",
      src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const categories = ["All", "Rooms & Suites", "Dining & Rooftop", "Facilities"];

  const filteredItems = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30 text-[#d4bc96] text-xs font-semibold">
          <Camera className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Visual Tour &amp; Photography</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Photo Gallery
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Explore our comfortable rooms, serviced apartments, open-air rooftop terrace, dining, and central Ikeja hotel premises.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${activeCategory === cat
                  ? "bg-gradient-to-r from-[#C5A880] to-[#b39164] text-[#12161f] shadow-glow font-bold scale-105"
                  : "bg-[#12161f] text-stone-300 hover:text-white hover:bg-[#1a202c] border border-white/10"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#0e121a] border border-white/10 shadow-xl"
            >
              <HotelImage
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14]/90 via-[#0b0e14]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />

              <div className="absolute bottom-4 left-4 right-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-[10px] uppercase font-bold text-[#d4bc96] tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold text-white font-serif">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
