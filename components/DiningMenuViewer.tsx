"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MenuItem } from "@/lib/types";
import { formatNaira } from "@/lib/utils";
import { Sparkles, Flame, Leaf } from "lucide-react";

interface DiningMenuViewerProps {
  menuItems: MenuItem[];
}

export default function DiningMenuViewer({ menuItems }: DiningMenuViewerProps) {
  const categories: Array<MenuItem["category"]> = [
    "Nigerian Heritage",
    "Starters & Grills",
    "Continental & Mains",
    "Breakfast",
    "Rooftop Bar & Cocktails",
  ];

  const [activeCategory, setActiveCategory] = useState<MenuItem["category"]>("Nigerian Heritage");

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              activeCategory === cat
                ? "bg-brand-500 text-navy-950 shadow-glow"
                : "bg-navy-900/80 text-stone-300 hover:text-white hover:bg-navy-800 border border-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group rounded-2xl bg-navy-900/60 border border-white/10 hover:border-brand-500/40 p-5 transition-all duration-300 shadow-luxury-dark flex flex-col justify-between"
          >
            <div className="space-y-3">
              {item.image && (
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-navy-950">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                    {item.isChefSpecial && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-500 text-navy-950 text-[10px] font-bold shadow-md">
                        <Sparkles className="w-3 h-3" />
                        <span>Chef Special</span>
                      </span>
                    )}
                    {item.isSpicy && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-900/90 text-rose-300 border border-rose-500/30 text-[10px] font-semibold">
                        <Flame className="w-3 h-3 text-rose-400" />
                        <span>Spicy</span>
                      </span>
                    )}
                    {item.isVegetarian && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-900/90 text-emerald-300 border border-emerald-500/30 text-[10px] font-semibold">
                        <Leaf className="w-3 h-3 text-emerald-400" />
                        <span>Veg</span>
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-serif text-base sm:text-lg font-bold text-white group-hover:text-brand-300 transition-colors">
                    {item.name}
                  </h4>
                </div>
                <p className="text-xs text-stone-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="pt-4 mt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-lg font-bold text-brand-400 font-serif">
                {formatNaira(item.price)}
              </span>
              <span className="text-[11px] text-stone-400">
                Freshly prepared to order
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
