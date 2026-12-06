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
  Loader2,
  Phone,
  Building2,
  MapPin,
  ExternalLink,
  Plus,
  Search,
  Download,
  Printer
} from "lucide-react";
import { Booking, Enquiry, Room } from "@/lib/types";
import { formatNaira, getWhatsAppLink } from "@/lib/utils";
import { ROOMS_DATA, HOTEL_INFO } from "@/lib/data/hotel-data";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"bookings" | "rooms" | "enquiries" | "hotel_info">("bookings");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [rooms, setRooms] = useState<Room[]>(ROOMS_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [updatingRef, setUpdatingRef] = useState<string | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const authRes = await fetch("/api/admin/auth");
      if (!authRes.ok) {
        router.push("/admin/login");
        return;
      }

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

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = statusFilter === "all" || b.bookingStatus === statusFilter;
    const matchesSearch = !searchQuery.trim() || 
      b.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.referenceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.guestPhone.includes(searchQuery) ||
      b.roomName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const exportToCSV = () => {
    if (bookings.length === 0) return;
    const headers = ["Reference", "Guest Name", "Phone", "Email", "Room", "Check In", "Check Out", "Nights", "Amount (NGN)", "Airport Shuttle", "Status", "Created At"];
    const rows = filteredBookings.map((b) => [
      b.referenceNumber,
      `"${b.guestName.replace(/"/g, '""')}"`,
      b.guestPhone,
      b.guestEmail,
      `"${b.roomName.replace(/"/g, '""')}"`,
      b.checkInDate,
      b.checkOutDate,
      b.totalNights,
      b.totalAmount,
      b.airportPickup ? "Yes" : "No",
      b.bookingStatus,
      b.createdAt,
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Ikeja_Airport_View_Bookings_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalRevenue = bookings.reduce((acc, b) => acc + (b.bookingStatus !== "cancelled" ? b.totalAmount : 0), 0);
  const confirmedCount = bookings.filter((b) => b.bookingStatus === "confirmed" || b.bookingStatus === "checked_in").length;
  const pendingCount = bookings.filter((b) => b.bookingStatus === "pending").length;

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">
            Staff Operations Portal
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            {HOTEL_INFO.name} Dashboard
          </h1>
          <p className="text-xs text-stone-400">
            {HOTEL_INFO.address} • Hotline: {HOTEL_INFO.phone}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchData}
            className="p-2.5 rounded-xl bg-[#12161f] hover:bg-[#1a202c] text-stone-300 border border-white/10 transition-colors flex items-center gap-2 text-xs"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>

          <button
            onClick={exportToCSV}
            className="p-2.5 rounded-xl bg-[#12161f] hover:bg-[#1a202c] text-stone-300 border border-white/10 transition-colors flex items-center gap-2 text-xs"
          >
            <Download className="w-4 h-4 text-[#C5A880]" />
            <span className="hidden sm:inline">Export CSV</span>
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

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-6 rounded-2xl bg-[#12161f]/80 border border-white/10 space-y-2 shadow-lg">
          <div className="text-xs text-stone-400">Total Bookings Value</div>
          <div className="font-serif text-2xl font-bold text-[#d4bc96]">
            {formatNaira(totalRevenue)}
          </div>
          <div className="text-[11px] text-stone-400">{bookings.length} total booking requests</div>
        </div>

        <div className="p-6 rounded-2xl bg-[#12161f]/80 border border-white/10 space-y-2 shadow-lg">
          <div className="text-xs text-stone-400">Confirmed / Checked-in</div>
          <div className="font-serif text-2xl font-bold text-emerald-400">
            {confirmedCount}
          </div>
          <div className="text-[11px] text-emerald-400/80">Active stays &amp; arrivals</div>
        </div>

        <div className="p-6 rounded-2xl bg-[#12161f]/80 border border-white/10 space-y-2 shadow-lg">
          <div className="text-xs text-stone-400">Pending Review</div>
          <div className="font-serif text-2xl font-bold text-amber-400">
            {pendingCount}
          </div>
          <div className="text-[11px] text-amber-400/80">Awaiting confirmation</div>
        </div>

        <div className="p-6 rounded-2xl bg-[#12161f]/80 border border-white/10 space-y-2 shadow-lg">
          <div className="text-xs text-stone-400">Guest Enquiries</div>
          <div className="font-serif text-2xl font-bold text-blue-400">
            {enquiries.length}
          </div>
          <div className="text-[11px] text-blue-400/80">Messages received</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab("bookings")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === "bookings"
              ? "bg-[#C5A880] text-[#12161f] shadow-sm font-bold"
              : "text-stone-300 hover:text-white hover:bg-white/5"
          }`}
        >
          Booking Requests ({bookings.length})
        </button>

        <button
          onClick={() => setActiveTab("rooms")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === "rooms"
              ? "bg-[#C5A880] text-[#12161f] shadow-sm font-bold"
              : "text-stone-300 hover:text-white hover:bg-white/5"
          }`}
        >
          Rooms &amp; Apartments ({rooms.length})
        </button>

        <button
          onClick={() => setActiveTab("enquiries")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === "enquiries"
              ? "bg-[#C5A880] text-[#12161f] shadow-sm font-bold"
              : "text-stone-300 hover:text-white hover:bg-white/5"
          }`}
        >
          Enquiries ({enquiries.length})
        </button>

        <button
          onClick={() => setActiveTab("hotel_info")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === "hotel_info"
              ? "bg-[#C5A880] text-[#12161f] shadow-sm font-bold"
              : "text-stone-300 hover:text-white hover:bg-white/5"
          }`}
        >
          Hotel Information
        </button>
      </div>

      {/* TAB 1: BOOKING REQUESTS */}
      {activeTab === "bookings" && (
        <div className="bg-[#12161f]/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#C5A880]" />
              <span>Guest Booking Requests</span>
            </h2>

            {/* Search & Status Filter */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search guest, ref, phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-[#1a202c] border border-white/10 text-xs text-white rounded-xl pl-9 pr-3 py-2 outline-none w-56 sm:w-64 focus:border-[#C5A880]"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-400">Filter:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-[#1a202c] border border-white/10 text-xs text-white rounded-xl px-3 py-2 outline-none focus:border-[#C5A880]"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="checked_in">Checked In</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="py-12 text-center text-stone-400">
              <Loader2 className="w-6 h-6 animate-spin mx-auto text-[#C5A880] mb-2" />
              <p className="text-xs">Loading records...</p>
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="py-12 text-center text-stone-400 text-sm">
              No booking requests matching criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-300">
                <thead className="bg-[#0e121a] text-stone-400 border-b border-white/10">
                  <tr>
                    <th className="p-3.5">Ref</th>
                    <th className="p-3.5">Guest &amp; Contacts</th>
                    <th className="p-3.5">Room</th>
                    <th className="p-3.5">Dates &amp; Stay</th>
                    <th className="p-3.5">Rate</th>
                    <th className="p-3.5">Airport Request</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredBookings.map((b) => (
                    <tr key={b.referenceNumber} className="hover:bg-white/5 transition-colors">
                      <td className="p-3.5 font-bold text-[#d4bc96]">
                        {b.referenceNumber}
                      </td>
                      <td className="p-3.5 space-y-1">
                        <div className="font-semibold text-white">{b.guestName}</div>
                        <div className="flex items-center gap-2 text-[11px]">
                          <a href={`tel:${b.guestPhone}`} className="text-stone-300 hover:text-white underline flex items-center gap-1">
                            <Phone className="w-3 h-3 text-[#C5A880]" />
                            <span>{b.guestPhone}</span>
                          </a>
                          <a 
                            href={getWhatsAppLink(`Hello ${b.guestName}, this is Ikeja Airport View Apartment Hotel regarding your reservation request ${b.referenceNumber}.`, b.guestPhone)} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-emerald-400 hover:text-emerald-300 font-medium"
                          >
                            WhatsApp
                          </a>
                        </div>
                        <div className="text-[10px] text-stone-500">{b.guestEmail}</div>
                      </td>
                      <td className="p-3.5 text-stone-200">
                        {b.roomName}
                      </td>
                      <td className="p-3.5">
                        <div>{b.checkInDate} &rarr; {b.checkOutDate}</div>
                        <div className="text-[10px] text-[#C5A880]">{b.totalNights} Night{b.totalNights > 1 ? "s" : ""} • {b.guestsCount} Guest(s)</div>
                      </td>
                      <td className="p-3.5 font-bold text-white">
                        {formatNaira(b.totalAmount)}
                      </td>
                      <td className="p-3.5">
                        {b.airportPickup ? (
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/20">
                            <Plane className="w-3 h-3 text-emerald-400" />
                            <span>{b.flightNumber || "Shuttle Needed"}</span>
                          </span>
                        ) : (
                          <span className="text-stone-500 text-[11px]">No</span>
                        )}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            b.bookingStatus === "confirmed"
                              ? "bg-emerald-950 text-emerald-300 border border-emerald-500/30"
                              : b.bookingStatus === "checked_in"
                              ? "bg-blue-950 text-blue-300 border border-blue-500/30"
                              : b.bookingStatus === "cancelled"
                              ? "bg-rose-950 text-rose-300 border border-rose-500/30"
                              : "bg-amber-950 text-amber-300 border border-amber-500/30"
                          }`}
                        >
                          {b.bookingStatus.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-3.5 text-right space-x-1">
                        {b.bookingStatus !== "confirmed" && (
                          <button
                            onClick={() => handleStatusChange(b.referenceNumber, "confirmed")}
                            disabled={updatingRef === b.referenceNumber}
                            className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-medium transition-colors"
                          >
                            Confirm
                          </button>
                        )}
                        {b.bookingStatus !== "checked_in" && (
                          <button
                            onClick={() => handleStatusChange(b.referenceNumber, "checked_in")}
                            disabled={updatingRef === b.referenceNumber}
                            className="px-2.5 py-1 rounded-lg bg-blue-700 hover:bg-blue-600 text-white text-[11px] font-medium transition-colors"
                          >
                            Check In
                          </button>
                        )}
                        {b.bookingStatus !== "cancelled" && (
                          <button
                            onClick={() => handleStatusChange(b.referenceNumber, "cancelled")}
                            disabled={updatingRef === b.referenceNumber}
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
      )}

      {/* TAB 2: ROOMS & INVENTORY */}
      {activeTab === "rooms" && (
        <div className="bg-[#12161f]/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <Bed className="w-5 h-5 text-[#C5A880]" />
              <span>Room Inventory &amp; Pricing Management</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rooms.map((room) => (
              <div key={room.id} className="p-5 rounded-2xl bg-[#0e121a] border border-white/10 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-white text-base">{room.name}</h3>
                    <p className="text-xs text-stone-400">{room.category} • {room.bedType} • {room.sizeSqM} m²</p>
                  </div>
                  <span className="text-sm font-serif font-bold text-[#d4bc96]">
                    {room.pricePerNight !== null ? formatNaira(room.pricePerNight) : "Rate on request"}
                  </span>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed">{room.tagline}</p>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {room.amenities.slice(0, 4).map((a, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-stone-400">
                      {a}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-emerald-400 font-medium">● Available for Booking</span>
                  <a href={`/rooms/${room.slug}`} target="_blank" rel="noopener noreferrer" className="text-[#C5A880] hover:underline flex items-center gap-1">
                    <span>View Public Page</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOMER ENQUIRIES */}
      {activeTab === "enquiries" && (
        <div className="bg-[#12161f]/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#C5A880]" />
            <span>Customer Inquiries &amp; Messages</span>
          </h2>

          {enquiries.length === 0 ? (
            <div className="py-8 text-center text-stone-400 text-xs">
              No customer inquiries recorded yet.
            </div>
          ) : (
            <div className="space-y-3">
              {enquiries.map((enq) => (
                <div key={enq.id} className="p-4 rounded-2xl bg-[#0e121a] border border-white/10 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-bold text-white text-sm">
                      {enq.name} ({enq.phone} • {enq.email})
                    </div>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#d4bc96]">
                      {enq.serviceType}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[#d4bc96]">{enq.subject}</div>
                  <p className="text-xs text-stone-300 leading-relaxed">{enq.message}</p>
                  <div className="pt-2 flex items-center gap-3 text-xs">
                    <a href={`tel:${enq.phone}`} className="text-[#C5A880] hover:underline">
                      Call Guest
                    </a>
                    <a href={getWhatsAppLink(`Hello ${enq.name}, thank you for contacting Ikeja Airport View Apartment Hotel regarding '${enq.subject}'.`, enq.phone)} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">
                      Reply on WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: HOTEL INFORMATION */}
      {activeTab === "hotel_info" && (
        <div className="bg-[#12161f]/80 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#C5A880]" />
            <span>Hotel Details &amp; Operational Setup</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-stone-300">
            <div className="p-5 rounded-2xl bg-[#0e121a] border border-white/10 space-y-2">
              <div className="text-stone-400 font-semibold uppercase tracking-wider">Business Identity</div>
              <div className="text-white text-base font-bold">{HOTEL_INFO.name}</div>
              <p className="text-stone-400">{HOTEL_INFO.tagline}</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0e121a] border border-white/10 space-y-2">
              <div className="text-stone-400 font-semibold uppercase tracking-wider">Registered Address</div>
              <div className="text-white font-medium">{HOTEL_INFO.address}</div>
              <p className="text-stone-400">Coordinates: {HOTEL_INFO.coordinates.lat}, {HOTEL_INFO.coordinates.lng}</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0e121a] border border-white/10 space-y-2">
              <div className="text-stone-400 font-semibold uppercase tracking-wider">Communication Channels</div>
              <div className="text-white">Phone: <strong>{HOTEL_INFO.phone}</strong></div>
              <div className="text-emerald-400">WhatsApp: <strong>+{HOTEL_INFO.whatsapp}</strong></div>
              <div className="text-white">Email: <strong>{HOTEL_INFO.email}</strong></div>
            </div>

            <div className="p-5 rounded-2xl bg-[#0e121a] border border-white/10 space-y-2">
              <div className="text-stone-400 font-semibold uppercase tracking-wider">Front Desk Timings</div>
              <div className="text-white">Check-in: {HOTEL_INFO.checkInTime}</div>
              <div className="text-white">Check-out: {HOTEL_INFO.checkOutTime}</div>
              <div className="text-emerald-400">Reception: 24 Hours / 7 Days</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
