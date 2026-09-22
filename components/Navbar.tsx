"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Phone, 
  MessageSquare, 
  Menu as MenuIcon, 
  X, 
  Plane, 
  ShieldCheck, 
  Zap, 
  MapPin,
  Calendar,
  ChevronRight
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

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Rooms & Suites", href: "/rooms" },
    { name: "Airport Transit & Shuttle", href: "/airport-transit" },
    { name: "The Horizon Dining", href: "/dining" },
    { name: "Meetings & Events", href: "/meetings-events" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact & Location", href: "/contact" },
  ];

  return (
    <>
      {/* Top Banner for Nigerian Business Trust & Direct Proximity */}
      <div className="bg-navy-950 text-stone-300 text-xs py-2 px-4 border-b border-white/5 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 text-brand-400 font-medium">
              <Plane className="w-3.5 h-3.5 text-brand-400" />
              <span>3 Mins to MMIA Lagos</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-emerald-400 font-medium">
              <Zap className="w-3.5 h-3.5" />
              <span>24/7 Uninterrupted Power</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-stone-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Armed Multi-Tier Security</span>
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto text-[11px] sm:text-xs">
            <a 
              href={`tel:${HOTEL_INFO.phone}`} 
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-brand-400" />
              <span>{HOTEL_INFO.phone}</span>
            </a>
            <a 
              href={getWhatsAppLink("Hello Ikeja Airport View, I would like to inquire about room reservations.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <MessageSquare className="w-3 h-3" />
              <span className="hidden sm:inline">WhatsApp Helpdesk</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? "bg-navy-900/95 backdrop-blur-md shadow-luxury-dark border-b border-white/10 py-3" 
            : "bg-navy-900/80 backdrop-blur-sm border-b border-white/5 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-400 via-brand-500 to-brand-700 flex items-center justify-center text-navy-950 font-bold shadow-glow group-hover:scale-105 transition-transform">
              <Plane className="w-5 h-5 text-navy-950" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-brand-300 transition-colors">
                IKEJA AIRPORT VIEW
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-widest uppercase text-brand-400 font-medium">
                Hotel • Suites • Transit Lounge
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-brand-300 ${
                    isActive ? "text-brand-400 border-b-2 border-brand-400 pb-1" : "text-stone-200"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-navy-950 font-semibold px-5 py-2.5 rounded-full text-sm shadow-glow transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Direct</span>
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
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
          <div className="lg:hidden fixed inset-x-0 top-[102px] bg-navy-950/98 backdrop-blur-xl border-b border-white/10 shadow-2xl transition-all duration-300 max-h-[85vh] overflow-y-auto z-50">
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
                          ? "bg-brand-500/10 text-brand-400 border border-brand-500/20"
                          : "text-stone-200 hover:bg-white/5"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </Link>
                  );
                })}
              </div>

              {/* Mobile Quick Action Buttons */}
              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <Link
                  href="/book"
                  className="flex items-center justify-center gap-2 w-full bg-brand-500 hover:bg-brand-400 text-navy-950 font-bold py-3.5 rounded-xl text-base shadow-glow transition-colors"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Reserve a Room / Check Rates</span>
                </Link>
                
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={`tel:${HOTEL_INFO.phone}`}
                    className="flex items-center justify-center gap-2 bg-navy-800 hover:bg-navy-700 text-white font-medium py-3 px-3 rounded-xl text-sm border border-white/10 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-400" />
                    <span>Call Desk</span>
                  </a>
                  <a
                    href={getWhatsAppLink("Hello, I would like to make an inquiry at Ikeja Airport View.")}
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
                <MapPin className="w-3.5 h-3.5 text-brand-400" />
                <span>Along Airport Road, Ikeja GRA, Lagos</span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
