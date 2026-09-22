"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Users, 
  Calendar, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Plane, 
  LogOut, 
  RefreshCw, 
  MessageSquare, 
  Bed, 
  ShieldCheck, 
  Loader2 
} from "lucide-react";
import { Booking, Enquiry, Room } from "@/lib/types";
import { formatNaira } from "@/lib/utils";
import { ROOMS_DATA } from "@/lib/data/hotel-data";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingRef, setUpdatingRef] = useState<string | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [bookingsRes, enquiriesRes] = await Promise.all([
        fetch("/api/bookings"),
        fetch("/api/enquiries"),
      ]);

      const bData = await bookingsRes.json();
      const eData = await enquiriesRes.json();

      if (bData.success) setBookings(bData.bookings);
      if (eData.success) setEnquiries(eData.enquiries);
    } catch {
      // Handled
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatusChange = async (referenceNumber: string, status: Booking["bookingStatus"]) => {
    setUpdatingRef(referenceNumber);
    try {
      const res = await fetch("/api/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ referenceNumber, status }),
      });

      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b.referenceNumber === referenceNumber ? { ...b, bookingStatus: status } : b))
        );
      }
    } catch {
      // Handled
    } finally {
      setUpdatingRef(null);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
  };

  const totalRevenue = bookings.reduce((acc, b) => acc + (b.bookingStatus !== "cancelled" ? b.totalAmount : 0), 0);
  const confirmedCount = bookings.filter((b) => b.bookingStatus === "confirmed" || b.bookingStatus === "checked_in").length;
  const pendingCount = bookings.filter((b) => b.bookingStatus === "pending").length;

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-brand-400">
            Management Portal
          </span>
          <h1 className="font-serif text-3xl font-bold text-white">
            Hotel Operations Dashboard
          </h1>
          <p className="text-xs text-stone-400">
            Real-time reservations, airport shuttle coordination, and guest inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchData}
            className="p-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-stone-300 border border-white/10 transition-colors flex items-center gap-2 text-xs"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>

          <button
            onClick={handleLogout}
            className="p-2.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 border border-rose-500/30 transition-colors flex items-center gap-2 text-xs font-semibold"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-6 rounded-2xl bg-navy-900/70 border border-white/10 space-y-2">
          <div className="text-xs text-stone-400">Total Bookings Value</div>
          <div className="font-serif text-2xl font-bold text-brand-400">
            {formatNaira(totalRevenue)}
          </div>
          <div className="text-[11px] text-stone-400">{bookings.length} reservations logged</div>
        </div>

        <div className="p-6 rounded-2xl bg-navy-900/70 border border-white/10 space-y-2">
          <div className="text-xs text-stone-400">Confirmed / Checked-in</div>
          <div className="font-serif text-2xl font-bold text-emerald-400">
            {confirmedCount}
          </div>
          <div className="text-[11px] text-emerald-400/80">Active stays &amp; arrivals</div>
        </div>

        <div className="p-6 rounded-2xl bg-navy-900/70 border border-white/10 space-y-2">
          <div className="text-xs text-stone-400">Pending Review</div>
          <div className="font-serif text-2xl font-bold text-amber-400">
            {pendingCount}
          </div>
          <div className="text-[11px] text-amber-400/80">Awaiting arrival check</div>
        </div>

        <div className="p-6 rounded-2xl bg-navy-900/70 border border-white/10 space-y-2">
          <div className="text-xs text-stone-400">Guest Enquiries</div>
          <div className="font-serif text-2xl font-bold text-blue-400">
            {enquiries.length}
          </div>
          <div className="text-[11px] text-blue-400/80">Contact &amp; Event requests</div>
        </div>
      </div>

      {/* Bookings Management Table */}
      <div className="bg-navy-900/70 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-luxury-dark">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-brand-400" />
            <span>Recent Guest Reservations</span>
          </h2>
          <span className="text-xs text-stone-400">{bookings.length} Total</span>
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-stone-400">
            <Loader2 className="w-6 h-6 animate-spin mx-auto text-brand-400 mb-2" />
            <p className="text-xs">Loading reservation records...</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="py-12 text-center text-stone-400 text-sm">
            No bookings recorded yet. New website reservations will appear here automatically.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-stone-300">
              <thead className="bg-navy-950/80 text-stone-400 border-b border-white/10">
                <tr>
                  <th className="p-3.5">Reference</th>
                  <th className="p-3.5">Guest &amp; Phone</th>
                  <th className="p-3.5">Room</th>
                  <th className="p-3.5">Dates</th>
                  <th className="p-3.5">Amount</th>
                  <th className="p-3.5">Airport Pickup</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {bookings.map((booking) => (
                  <tr key={booking.referenceNumber} className="hover:bg-white/5 transition-colors">
                    <td className="p-3.5 font-bold text-brand-300">
                      {booking.referenceNumber}
                    </td>
                    <td className="p-3.5">
                      <div className="font-semibold text-white">{booking.guestName}</div>
                      <div className="text-[11px] text-stone-400">{booking.guestPhone}</div>
                      <div className="text-[10px] text-stone-400">{booking.guestEmail}</div>
                    </td>
                    <td className="p-3.5 text-stone-200">
                      {booking.roomName}
                    </td>
                    <td className="p-3.5">
                      <div>{booking.checkInDate} to {booking.checkOutDate}</div>
                      <div className="text-[10px] text-brand-400">{booking.totalNights} Night{booking.totalNights > 1 ? "s" : ""}</div>
                    </td>
                    <td className="p-3.5 font-bold text-white">
                      {formatNaira(booking.totalAmount)}
                    </td>
                    <td className="p-3.5">
                      {booking.airportPickup ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/20">
                          <Plane className="w-3 h-3" />
                          <span>{booking.flightNumber || "Yes"}</span>
                        </span>
                      ) : (
                        <span className="text-stone-500">None</span>
                      )}
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          booking.bookingStatus === "confirmed"
                            ? "bg-emerald-950 text-emerald-300 border border-emerald-500/30"
                            : booking.bookingStatus === "checked_in"
                            ? "bg-blue-950 text-blue-300 border border-blue-500/30"
                            : booking.bookingStatus === "cancelled"
                            ? "bg-rose-950 text-rose-300 border border-rose-500/30"
                            : "bg-amber-950 text-amber-300 border border-amber-500/30"
                        }`}
                      >
                        {booking.bookingStatus.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-1">
                      {booking.bookingStatus !== "confirmed" && (
                        <button
                          onClick={() => handleStatusChange(booking.referenceNumber, "confirmed")}
                          disabled={updatingRef === booking.referenceNumber}
                          className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-medium transition-colors"
                        >
                          Confirm
                        </button>
                      )}
                      {booking.bookingStatus !== "checked_in" && (
                        <button
                          onClick={() => handleStatusChange(booking.referenceNumber, "checked_in")}
                          disabled={updatingRef === booking.referenceNumber}
                          className="px-2.5 py-1 rounded-lg bg-blue-700 hover:bg-blue-600 text-white text-[11px] font-medium transition-colors"
                        >
                          Check In
                        </button>
                      )}
                      {booking.bookingStatus !== "cancelled" && (
                        <button
                          onClick={() => handleStatusChange(booking.referenceNumber, "cancelled")}
                          disabled={updatingRef === booking.referenceNumber}
                          className="px-2.5 py-1 rounded-lg bg-rose-900/60 hover:bg-rose-800 text-rose-200 text-[11px] font-medium transition-colors"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Enquiries & Messages List */}
      <div className="bg-navy-900/70 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-luxury-dark">
        <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-brand-400" />
          <span>Customer &amp; Event Inquiries</span>
        </h2>

        {enquiries.length === 0 ? (
          <div className="py-8 text-center text-stone-400 text-xs">
            No customer inquiries yet.
          </div>
        ) : (
          <div className="space-y-3">
            {enquiries.map((enq) => (
              <div key={enq.id} className="p-4 rounded-2xl bg-navy-950/70 border border-white/10 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-bold text-white text-sm">
                    {enq.name} ({enq.phone} • {enq.email})
                  </div>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-brand-300">
                    {enq.serviceType}
                  </span>
                </div>
                <div className="text-xs font-semibold text-brand-300">{enq.subject}</div>
                <p className="text-xs text-stone-300 leading-relaxed">{enq.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
