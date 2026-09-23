"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Phone, 
  MessageSquare, 
  Menu as MenuIcon, 
  X, 
  Building2, 
  ShieldCheck, 
  Zap, 
  MapPin,
  Calendar,
  ChevronRight,
  Plane
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/data/hotel-data";
import { getWhatsAppLink } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Rooms & Apartments", href: "/rooms" },
    { name: "Airport & Location", href: "/airport-transit" },
    { name: "Dining & Lounge", href: "/dining" },
    { name: "Meetings & Events", href: "/meetings-events" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top Banner with exact location & contact */}
      <div className="bg-[#0e121a] text-stone-300 text-xs py-2 px-4 border-b border-white/5 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-5 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 text-stone-200">
              <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>6 Olaide Tomori St, Off Medical Rd, Ikeja</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-emerald-400 font-medium">
              <Zap className="w-3.5 h-3.5" />
              <span>24/7 Power</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-stone-300">
              <Plane className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Convenient Airport Access</span>
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto text-[11px] sm:text-xs">
            <a 
              href={`tel:${HOTEL_INFO.phone}`} 
              className="flex items-center gap-1.5 text-stone-200 hover:text-white font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>{HOTEL_INFO.phone}</span>
            </a>
            <a 
              href={getWhatsAppLink("Hello Ikeja Airport View Apartment Hotel, I would like to make a reservation inquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? "bg-[#12161f]/95 backdrop-blur-md shadow-2xl border-b border-white/10 py-3" 
            : "bg-[#12161f]/85 backdrop-blur-sm border-b border-white/5 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d4bc96] via-[#c5a880] to-[#96774e] flex items-center justify-center text-[#12161f] font-bold shadow-md group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5 text-[#12161f]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-[#d4bc96] transition-colors">
                IKEJA AIRPORT VIEW
              </span>
              <span className="text-[10px] tracking-widest uppercase text-[#C5A880] font-medium">
                Apartment Hotel • Ikeja, Lagos
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-[#d4bc96] ${
                    isActive ? "text-[#C5A880] border-b-2 border-[#C5A880] pb-1" : "text-stone-200"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Prominent Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C5A880] to-[#b39164] hover:from-[#d4bc96] hover:to-[#c5a880] text-[#12161f] font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK A ROOM</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[102px] bg-[#0e121a]/98 backdrop-blur-xl border-b border-white/10 shadow-2xl transition-all duration-300 max-h-[85vh] overflow-y-auto z-50">
            <div className="p-5 space-y-4">
              <div className="space-y-1">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? "bg-[#C5A880]/15 text-[#C5A880] border border-[#C5A880]/30"
                          : "text-stone-200 hover:bg-white/5"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </Link>
                  );
                })}
              </div>

              {/* Mobile CTAs */}
              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <Link
                  href="/book"
                  className="flex items-center justify-center gap-2 w-full bg-[#C5A880] hover:bg-[#d4bc96] text-[#12161f] font-bold py-3.5 rounded-xl text-base shadow-md transition-colors"
                >
                  <Calendar className="w-5 h-5" />
                  <span>BOOK A ROOM</span>
                </Link>
                
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={`tel:${HOTEL_INFO.phone}`}
                    className="flex items-center justify-center gap-2 bg-[#1a202c] hover:bg-[#252d3d] text-white font-medium py-3 px-3 rounded-xl text-sm border border-white/10 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#C5A880]" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={getWhatsAppLink("Hello Ikeja Airport View Apartment Hotel, I would like to inquire about room availability.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-medium py-3 px-3 rounded-xl text-sm transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="pt-2 text-xs text-stone-400 text-center flex items-center justify-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>6 Olaide Tomori St, Off Medical Rd, Ikeja</span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
