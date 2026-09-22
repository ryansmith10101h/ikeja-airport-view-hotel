import React from "react";
import { 
  Plane, 
  Zap, 
  ShieldCheck, 
  Wifi, 
  VolumeX, 
  Utensils, 
  Briefcase, 
  Clock 
} from "lucide-react";
import { AMENITIES_LIST } from "@/lib/data/hotel-data";

export default function AmenitiesGrid() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Plane": return <Plane className="w-6 h-6 text-brand-400" />;
      case "Zap": return <Zap className="w-6 h-6 text-amber-400" />;
      case "ShieldCheck": return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
      case "Wifi": return <Wifi className="w-6 h-6 text-blue-400" />;
      case "VolumeX": return <VolumeX className="w-6 h-6 text-purple-400" />;
      case "Utensils": return <Utensils className="w-6 h-6 text-rose-400" />;
      case "Briefcase": return <Briefcase className="w-6 h-6 text-brand-400" />;
      case "Clock": return <Clock className="w-6 h-6 text-cyan-400" />;
      default: return <Zap className="w-6 h-6 text-brand-400" />;
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {AMENITIES_LIST.map((item, index) => (
        <div
          key={index}
          className="group p-6 rounded-2xl bg-navy-900/40 border border-white/10 hover:border-brand-500/40 hover:bg-navy-900/80 transition-all duration-300 shadow-luxury-dark flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-navy-950 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                {getIcon(item.icon)}
              </div>
              {item.badge && (
                <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-brand-300">
                  {item.badge}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <h4 className="font-serif text-lg font-bold text-white group-hover:text-brand-300 transition-colors">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
