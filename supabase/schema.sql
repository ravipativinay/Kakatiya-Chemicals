-- Kakatiya Chemicals — Supabase Database Schema
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard → SQL Editor

-- Buyer inquiries table
CREATE TABLE IF NOT EXISTS buyer_inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  -- Contact
  full_name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  designation TEXT,
  mobile TEXT NOT NULL,
  alternate_mobile TEXT,
  email TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  gst_number TEXT,

  -- Product
  chemical_name TEXT NOT NULL,
  cas_number TEXT,
  trade_name TEXT,
  quantity TEXT NOT NULL,
  quantity_unit TEXT NOT NULL,
  purity_grade TEXT NOT NULL,
  application TEXT,
  quality_specs TEXT,
  accept_alternatives TEXT,

  -- Delivery
  delivery_date TEXT,
  delivery_location TEXT NOT NULL,
  packaging TEXT,
  packaging_count TEXT,
  incoterms TEXT,
  budget_range TEXT,
  payment_terms TEXT,
  sample_required TEXT,
  documents_needed TEXT[] DEFAULT '{}',
  documents_uploaded TEXT[] DEFAULT '{}',

  -- Meta
  how_found TEXT,
  additional_message TEXT,
  inquiry_type TEXT DEFAULT 'buyer',
  status TEXT DEFAULT 'new'
);

-- Seller inquiries table
CREATE TABLE IF NOT EXISTS seller_inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  -- Contact
  full_name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  company_type TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  gst_number TEXT,
  warehouse_location TEXT,

  -- Product
  chemical_name TEXT NOT NULL,
  cas_number TEXT,
  available_quantity TEXT NOT NULL,
  quantity_unit TEXT NOT NULL,
  purity_grade TEXT NOT NULL,
  batch_date TEXT,
  shelf_life TEXT,
  coa_available TEXT NOT NULL,
  specifications TEXT NOT NULL,
  packaging TEXT[] DEFAULT '{}',
  moq TEXT,
  documents_uploaded TEXT[] DEFAULT '{}',

  -- Pricing
  quoted_price TEXT NOT NULL,
  price_unit TEXT NOT NULL,
  price_valid_until TEXT,
  price_negotiable TEXT NOT NULL,
  payment_terms TEXT,
  delivery_timeline TEXT NOT NULL,
  can_deliver_to_godown TEXT,
  pricing_type TEXT,
  stock_location TEXT NOT NULL,

  -- Meta
  regular_supply TEXT,
  origin TEXT,
  how_found TEXT,
  additional_message TEXT,
  inquiry_type TEXT DEFAULT 'seller',
  status TEXT DEFAULT 'new'
);

-- Enable Row Level Security
ALTER TABLE buyer_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE seller_inquiries ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (public form submissions)
CREATE POLICY "Allow public insert on buyer_inquiries"
  ON buyer_inquiries FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public insert on seller_inquiries"
  ON seller_inquiries FOR INSERT
  TO anon
  WITH CHECK (true);

-- Indexes for admin queries
CREATE INDEX idx_buyer_inquiries_created ON buyer_inquiries(created_at DESC);
CREATE INDEX idx_seller_inquiries_created ON seller_inquiries(created_at DESC);
CREATE INDEX idx_buyer_inquiries_status ON buyer_inquiries(status);
CREATE INDEX idx_seller_inquiries_status ON seller_inquiries(status);
