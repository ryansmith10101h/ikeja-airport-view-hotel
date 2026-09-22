"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, MessageSquare, Loader2 } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "general",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to send enquiry. Please try WhatsApp.");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        serviceType: "general",
        subject: "",
        message: "",
      });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please connect with us directly.");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-navy-900/90 border border-emerald-500/30 rounded-3xl p-8 sm:p-10 text-center space-y-5 shadow-luxury-dark">
        <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h3 className="font-serif text-2xl font-bold text-white">Enquiry Received!</h3>
          <p className="text-sm text-stone-300 max-w-md mx-auto leading-relaxed">
            Thank you for reaching out to Ikeja Airport View. Our front desk &amp; reservations team will respond to your phone or email within 15 minutes.
          </p>
        </div>
        <div className="pt-2">
          <button
            onClick={() => setStatus("idle")}
            className="px-6 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-700 text-stone-200 text-xs font-semibold transition-colors"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-navy-900/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-luxury-dark">
      {status === "error" && (
        <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-start justify-between gap-3">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
          <a
            href={getWhatsAppLink(`Hello Ikeja Airport View, I am trying to enquire: ${formData.message || 'General enquiry'}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-bold underline text-rose-300 hover:text-white"
          >
            Send on WhatsApp
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Dr. Kalu Okonkwo"
            className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none transition-all"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. kalu@example.com"
            className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Phone Number */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+234 803 123 4567"
            className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none transition-all"
          />
        </div>

        {/* Service Type */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
            Service Required *
          </label>
          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl py-3 px-4 text-sm text-white outline-none transition-all appearance-none"
          >
            <option value="general" className="bg-navy-900">General Reservation Enquiry</option>
            <option value="airport_transit" className="bg-navy-900">Airport Chauffeur Shuttle / Day-Use</option>
            <option value="events_banquet" className="bg-navy-900">Executive Boardroom / Rooftop Event</option>
            <option value="corporate_booking" className="bg-navy-900">Corporate &amp; Group Long-stay Contract</option>
            <option value="dining_reservation" className="bg-navy-900">The Horizon Restaurant Table Booking</option>
          </select>
        </div>
      </div>

      {/* Subject */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
          Subject *
        </label>
        <input
          type="text"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
          placeholder="e.g. Airport Shuttle schedule &amp; Executive Suite for Oct 12"
          className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none transition-all"
        />
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
          Your Message / Special Requests *
        </label>
        <textarea
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Please let us know your requirements, flight details, or specific preferences..."
          className="w-full bg-navy-950/80 border border-white/15 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 rounded-xl py-3 px-4 text-sm text-white placeholder:text-stone-500 outline-none transition-all resize-y"
        />
      </div>

      {/* Submit Button & WhatsApp Quick Link */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full sm:w-auto bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 text-navy-950 font-bold px-8 py-3.5 rounded-xl text-sm shadow-glow transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Message</span>
            </>
          )}
        </button>

        <a
          href={getWhatsAppLink("Hello Ikeja Airport View, I would like to make an inquiry via WhatsApp.")}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-950/60 border border-emerald-500/30 hover:bg-emerald-900/60 text-emerald-300 text-xs font-medium py-3 px-5 rounded-xl transition-colors"
        >
          <MessageSquare className="w-4 h-4 text-emerald-400" />
          <span>Or Chat Live on WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
