-- =====================================================================
-- IKEJA AIRPORT VIEW HOTEL & SUITES - SUPABASE POSTGRESQL SCHEMA
-- =====================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Rooms Table
CREATE TABLE IF NOT EXISTS rooms (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT,
  description TEXT NOT NULL,
  price_per_night NUMERIC NOT NULL,
  price_usd NUMERIC,
  original_price NUMERIC,
  adult_capacity INT NOT NULL DEFAULT 2,
  child_capacity INT NOT NULL DEFAULT 0,
  bed_type TEXT NOT NULL,
  size_sqm INT NOT NULL,
  images TEXT[] NOT NULL DEFAULT '{}',
  featured_image TEXT NOT NULL,
  amenities TEXT[] NOT NULL DEFAULT '{}',
  features TEXT[] NOT NULL DEFAULT '{}',
  is_available BOOLEAN NOT NULL DEFAULT true,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  category TEXT NOT NULL CHECK (category IN ('Standard', 'Deluxe', 'Executive', 'Suite', 'Apartment', 'Transit')),
  airport_view BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference_number TEXT UNIQUE NOT NULL,
  room_id TEXT REFERENCES rooms(id) ON DELETE SET NULL,
  room_name TEXT NOT NULL,
  guest_name TEXT NOT NULL,
  guest_email TEXT NOT NULL,
  guest_phone TEXT NOT NULL,
  check_in_date DATE NOT NULL,
  check_out_date DATE NOT NULL,
  guests_count INT NOT NULL DEFAULT 1,
  total_nights INT NOT NULL DEFAULT 1,
  room_price_total NUMERIC NOT NULL,
  airport_pickup BOOLEAN NOT NULL DEFAULT false,
  flight_number TEXT,
  arrival_time TEXT,
  special_requests TEXT,
  total_amount NUMERIC NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid_on_arrival', 'confirmed', 'cancelled')),
  booking_status TEXT NOT NULL DEFAULT 'pending' CHECK (booking_status IN ('pending', 'confirmed', 'checked_in', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Enquiries & Contact Table
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  service_type TEXT NOT NULL DEFAULT 'general' CHECK (service_type IN ('general', 'airport_transit', 'events_banquet', 'corporate_booking', 'dining_reservation')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Dining Menu Table
CREATE TABLE IF NOT EXISTS menu_items (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Breakfast', 'Starters & Grills', 'Nigerian Heritage', 'Continental & Mains', 'Rooftop Bar & Cocktails', 'Desserts')),
  description TEXT NOT NULL,
  price NUMERIC NOT NULL,
  is_chef_special BOOLEAN DEFAULT false,
  is_spicy BOOLEAN DEFAULT false,
  is_vegetarian BOOLEAN DEFAULT false,
  image TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Testimonials & Reviews Table
CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,
  guest_name TEXT NOT NULL,
  guest_location TEXT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  date TEXT NOT NULL,
  comment TEXT NOT NULL,
  verified_stay BOOLEAN DEFAULT true,
  room_stayed TEXT,
  source TEXT DEFAULT 'Direct Guest',
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Row Level Security (RLS)
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Allow public read on rooms" ON rooms FOR SELECT USING (true);
CREATE POLICY "Allow public read on menu_items" ON menu_items FOR SELECT USING (is_active = true);
CREATE POLICY "Allow public read on reviews" ON reviews FOR SELECT USING (is_published = true);

-- Public Insert Policies for Booking and Contact Enquiries
CREATE POLICY "Allow public insert on bookings" ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert on enquiries" ON enquiries FOR INSERT WITH CHECK (true);

-- Admin Full Access Policies (Service Role / Authenticated)
CREATE POLICY "Allow authenticated users full access on rooms" ON rooms FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow authenticated users full access on bookings" ON bookings FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow authenticated users full access on enquiries" ON enquiries FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow authenticated users full access on menu_items" ON menu_items FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow authenticated users full access on reviews" ON reviews FOR ALL TO authenticated USING (true);

-- Indexes for high performance
CREATE INDEX IF NOT EXISTS idx_bookings_reference ON bookings(reference_number);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(booking_status);
CREATE INDEX IF NOT EXISTS idx_bookings_checkin ON bookings(check_in_date);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
