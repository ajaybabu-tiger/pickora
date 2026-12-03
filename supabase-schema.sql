-- ========================================================
-- PICKORA — SUPABASE DATABASE SCHEMA
-- Production Schema with Row Level Security (RLS)
-- ========================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  category TEXT NOT NULL,
  category_slug TEXT NOT NULL,
  price NUMERIC NOT NULL,
  original_price NUMERIC,
  last_verified_date DATE NOT NULL DEFAULT CURRENT_DATE,
  store TEXT NOT NULL,
  affiliate_url TEXT NOT NULL,
  rating NUMERIC(2,1),
  rating_count INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT false,
  trending BOOLEAN DEFAULT false,
  under_999 BOOLEAN DEFAULT false,
  editors_pick BOOLEAN DEFAULT false,
  new_arrival BOOLEAN DEFAULT false,
  thumbnail TEXT NOT NULL,
  images TEXT[] NOT NULL DEFAULT '{}',
  description TEXT NOT NULL,
  editorial_review TEXT NOT NULL,
  specs JSONB DEFAULT '{}'::jsonb,
  pros TEXT[] NOT NULL DEFAULT '{}',
  cons TEXT[] NOT NULL DEFAULT '{}',
  best_for TEXT[] NOT NULL DEFAULT '{}',
  tags TEXT[] NOT NULL DEFAULT '{}',
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexing for fast search and discovery filters
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_slug);
CREATE INDEX IF NOT EXISTS idx_products_price ON public.products(price);
CREATE INDEX IF NOT EXISTS idx_products_under999 ON public.products(under_999) WHERE under_999 = true;
CREATE INDEX IF NOT EXISTS idx_products_trending ON public.products(trending) WHERE trending = true;
CREATE INDEX IF NOT EXISTS idx_products_featured ON public.products(featured) WHERE featured = true;

-- 2. EDITORIAL ARTICLES / GUIDES TABLE
CREATE TABLE IF NOT EXISTS public.guides (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  category TEXT NOT NULL,
  category_slug TEXT NOT NULL,
  read_time TEXT NOT NULL,
  publish_date DATE NOT NULL DEFAULT CURRENT_DATE,
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL,
  author_avatar TEXT NOT NULL,
  cover_image TEXT NOT NULL,
  table_of_contents JSONB DEFAULT '[]'::jsonb,
  featured_product_ids TEXT[] DEFAULT '{}',
  content JSONB NOT NULL DEFAULT '[]'::jsonb,
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. NEWSLETTER SUBSCRIBERS TABLE
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  source TEXT DEFAULT 'homepage',
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. CONTACT INQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ROW LEVEL SECURITY (RLS) POLICIES

-- Products: Everyone can read published items; authenticated admins can manage all rows
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published products"
  ON public.products
  FOR SELECT
  USING (published = true);

CREATE POLICY "Authenticated admins can view all products"
  ON public.products
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated admins can insert products"
  ON public.products
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated admins can update products"
  ON public.products
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated admins can delete products"
  ON public.products
  FOR DELETE
  TO authenticated
  USING (true);

-- Guides: Everyone can read published guides
ALTER TABLE public.guides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published guides"
  ON public.guides
  FOR SELECT
  USING (published = true);

CREATE POLICY "Authenticated users can manage guides"
  ON public.guides
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Newsletter: Anyone can subscribe
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can subscribe to newsletter"
  ON public.newsletter_subscribers
  FOR INSERT
  WITH CHECK (true);

-- Contact: Anyone can submit contact messages
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can submit contact messages"
  ON public.contact_inquiries
  FOR INSERT
  WITH CHECK (true);

