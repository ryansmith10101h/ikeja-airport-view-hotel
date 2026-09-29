"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MenuItem } from "@/lib/types";
import { formatNaira } from "@/lib/utils";
import { Sparkles, Flame, Leaf, UtensilsCrossed } from "lucide-react";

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
    "Desserts",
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
                ? "bg-gradient-to-r from-[#C5A880] to-[#b39164] text-[#12161f] shadow-glow font-bold scale-105"
                : "bg-[#12161f]/90 text-stone-300 hover:text-white hover:bg-[#1a202c] border border-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Cards Grid or Empty State */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl bg-[#12161f]/80 border border-white/10 hover:border-[#C5A880]/40 p-5 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-3">
                {item.image && (
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0e121a]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e121a]/85 via-transparent to-transparent" />
                    
                    <div className="absolute top-2.5 right-2.5 flex flex-wrap gap-1.5 justify-end">
                      {item.isChefSpecial && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C5A880] text-[#12161f] text-[10px] font-bold shadow-md">
                          <Sparkles className="w-3 h-3" />
                          <span>Chef Special</span>
                        </span>
                      )}
                      {item.isSpicy && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-950/90 text-rose-300 border border-rose-500/30 text-[10px] font-semibold">
                          <Flame className="w-3 h-3 text-rose-400" />
                          <span>Spicy</span>
                        </span>
                      )}
                      {item.isVegetarian && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/90 text-emerald-300 border border-emerald-500/30 text-[10px] font-semibold">
                          <Leaf className="w-3 h-3 text-emerald-400" />
                          <span>Veg</span>
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <h4 className="font-serif text-base sm:text-lg font-bold text-white group-hover:text-[#d4bc96] transition-colors leading-snug">
                    {item.name}
                  </h4>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-lg font-bold text-[#d4bc96] font-serif">
                  {formatNaira(item.price)}
                </span>
                <span className="text-[11px] text-stone-400">
                  Freshly made to order
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 bg-[#12161f]/60 border border-white/10 rounded-3xl space-y-3 max-w-md mx-auto">
          <UtensilsCrossed className="w-10 h-10 text-[#C5A880] mx-auto opacity-70" />
          <h3 className="font-serif text-lg font-bold text-white">Daily Specials in Preparation</h3>
          <p className="text-xs text-stone-400">
            Our culinary team updates this section daily. Please ask our front desk or message us on WhatsApp for custom orders.
          </p>
        </div>
      )}
    </div>
  );
}
