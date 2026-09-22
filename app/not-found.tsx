import React from "react";
import Link from "next/link";
import { Plane, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-20 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-navy-900 border border-brand-500/30 flex items-center justify-center mx-auto text-brand-400 shadow-glow">
          <Plane className="w-8 h-8 rotate-45" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-400">
            Error 404
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Page Not Found
          </h1>
          <p className="text-stone-400 text-sm">
            The flight path you requested does not exist or has moved. Return to the main terminal to continue.
          </p>
        </div>

        <div className="pt-2 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-400 text-navy-950 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-glow"
          >
            <Home className="w-4 h-4" />
            <span>Go to Homepage</span>
          </Link>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-stone-200 border border-white/10 px-5 py-3 rounded-xl text-sm transition-colors"
          >
            <span>Browse Rooms</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
