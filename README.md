# Ikeja Airport View Hotel & Suites ✈️🏨

> **Unmatched Proximity. Acoustic Serenity. 3 Minutes from Lagos Airport.**

A production-grade web application and direct reservation system built for **Ikeja Airport View Hotel & Suites**, located along Airport Road in Ikeja GRA, Lagos, Nigeria.

---

## 🌟 Key Business & UX Features

- **3-Minute Airport Access**: Instant chauffeur pickup coordination for Murtala Muhammed International Airport (MMIA Terminal 1 & 2) and MMA2 Domestic Terminal.
- **Acoustic Double & Triple Glazing**: Soundproof suites designed for peaceful sleep right next to the airport runway.
- **100% Guaranteed Uninterrupted Clean Power**: Triple-redundant power system (Dual Cummins Industrial Generators + Automated Grid Sync + Solar Inverters).
- **Nigerian Business UX Integration**:
  - Live ₦ (Naira) pricing with USD exchange estimates
  - Direct WhatsApp Reservation & Helpdesk (+234 802 345 6789)
  - 24/7 Front Desk Phone Call hotlines
  - Interactive Google Maps location directions in Ikeja GRA
  - Flight Transit Day-Use rooms (6-hour & 10-hour blocks)
- **The Horizon Rooftop Lounge & Restaurant**:
  - Authentic Nigerian heritage delicacies (Seafood Okro, Smoked Jollof, Charcoal Suya)
  - Continental fine dining, craft cocktails & Lagos runway sunset views
  - Table booking & room service ordering
- **Executive Meetings & Events**: Boardroom & rooftop event hall booking.
- **Admin / Staff Operations Dashboard (`/admin`)**:
  - Live booking revenue metrics & reservation status tracking (Pending / Confirmed / Checked-in / Cancelled)
  - Guest contact & event inquiries manager

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Server & Client Components)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with a curated luxury dark hospitality palette (Obsidian, Warm Champagne Gold, Deep Navy)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Database & Auth**: [Supabase](https://supabase.com/) (PostgreSQL with Row-Level Security, server-side client, resilient offline fallback)
- **SEO & Structured Data**: Dynamic `sitemap.ts`, `robots.ts`, OpenGraph metadata, JSON-LD Schema.org (`Hotel`, `LocalBusiness`)

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/your-org/ikeja-airport-view.git
cd "IKEJA AIRPORT VIEW"
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and set your credentials:

```bash
cp .env.example .env.local
```

| Variable | Description | Default / Example |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL | `https://your-project.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Anonymous Key | `your-anon-key` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Service Role Secret Key | `your-service-role-key` |
| `NEXT_PUBLIC_BUSINESS_PHONE` | Front Desk Phone Number | `+2348023456789` |
| `NEXT_PUBLIC_BUSINESS_WHATSAPP` | WhatsApp Booking Number | `2348023456789` |
| `ADMIN_SECRET_PASSCODE` | Staff Admin Portal Access Passcode | `AirportView2026!Lagos` |

### 3. Database Setup (Supabase)

Run the SQL script located in `lib/db/schema.sql` in your Supabase SQL Editor. This sets up:
- `rooms` table
- `bookings` table with reference indexing
- `enquiries` table
- `menu_items` table
- Row Level Security (RLS) policies

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### 5. Production Build

```bash
npm run build
npm start
```

---

## 📱 Mobile-First Quick Actions

The site features a sticky mobile navigation bar optimized for Nigerian mobile guests:
- **Call Now**: Direct front desk hotline dialer
- **WhatsApp**: Instant booking & concierge chat
- **Directions**: One-tap Google Maps directions
- **Book Now**: Fast multi-step reservation drawer

---

## 🔐 Staff / Admin Access

Navigate to `/admin` or `/admin/login`
- **Demo Passcode**: `admin` or `AirportView2026!Lagos`

---

## 📄 License

Proprietary © 2026 Ikeja Airport View Hotel & Suites. All rights reserved.
