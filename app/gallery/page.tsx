import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { Sparkles, Camera } from "lucide-react";

export const metadata: Metadata = {
  title: "Photo & Video Gallery | Ikeja Airport View Hotel",
  description:
    "Explore high-resolution photography of our luxury rooms, runway views, The Horizon Rooftop Restaurant, executive boardroom, and hotel premises.",
};

export default function GalleryPage() {
  const galleryItems = [
    {
      title: "Deluxe Runway View Bedroom",
      category: "Rooms & Suites",
      src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Executive Business Suite Living Area",
      category: "Rooms & Suites",
      src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Presidential Penthouse Suite",
      category: "Rooms & Suites",
      src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "The Horizon Rooftop Terrace Sunset",
      category: "Dining & Rooftop",
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Lagos Seafood Okro Special",
      category: "Dining & Rooftop",
      src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Charcoal Grilled Suya Platter",
      category: "Dining & Rooftop",
      src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Executive Conference Boardroom",
      category: "Facilities",
      src: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Airport Chauffeur VIP Shuttle Fleet",
      category: "Facilities",
      src: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Marble Bathroom with Soaking Tub",
      category: "Rooms & Suites",
      src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <div className="pt-24 pb-20 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <Camera className="w-3.5 h-3.5 text-brand-400" />
          <span>Visual Tour &amp; Architecture</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Photo Gallery
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Explore our soundproof rooms, skyline rooftop dining, executive boardrooms, and serene hotel ambiance in Ikeja, Lagos.
        </p>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-navy-950 border border-white/10 shadow-luxury-dark"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />
              
              <div className="absolute bottom-4 left-4 right-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-[10px] uppercase font-bold text-brand-400 tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold text-white">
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
