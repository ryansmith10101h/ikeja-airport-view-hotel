import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Booking | Ikeja Airport View",
  description: "Terms and conditions for room reservations, cancellations, and airport transit services.",
};

export default function TermsPage() {
  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
        Terms of Booking &amp; Hotel Policies
      </h1>

      <div className="space-y-6 text-sm text-stone-300 leading-relaxed bg-navy-900/60 p-6 sm:p-8 rounded-3xl border border-white/10">
        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">1. Check-In and Check-Out Policy</h2>
          <p>
            Standard check-in time is 2:00 PM (WAT). Early check-in is subject to room availability upon arrival. Standard check-out time is 12:00 PM (WAT). Late check-out requests should be communicated to the front desk at least 4 hours prior.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">2. Airport Chauffeur Shuttle</h2>
          <p>
            Complimentary airport transfers apply to Murtala Muhammed International Airport (MMIA Terminal 1 &amp; 2) and MMA2 Domestic Terminal for all direct room bookings. Flight details must be provided prior to landing for pickup guarantee.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">3. Payment &amp; Cancellation</h2>
          <p>
            We accept Nigerian Naira (NGN), Major International Credit/Debit Cards, and Direct Bank Transfers. Reservations may be cancelled without penalty up to 24 hours prior to scheduled arrival date.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">4. Safety &amp; Security</h2>
          <p>
            All guests are required to present valid government-issued identification (National ID, International Passport, or Driver&apos;s License) during physical check-in.
          </p>
        </section>
      </div>
    </div>
  );
}
