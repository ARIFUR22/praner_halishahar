-- ====================================================================
-- Social Welfare Foundation - Supabase Database Schema & RLS Policies
-- ====================================================================

-- 1. Profiles & Admin Users
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL,
  role TEXT DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'moderator')),
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone" 
ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Only admins can update their profile" 
ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- 2. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  short_description TEXT NOT NULL,
  short_description_bn TEXT NOT NULL,
  full_description TEXT NOT NULL,
  full_description_bn TEXT NOT NULL,
  image TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('upcoming', 'ongoing', 'completed')),
  category TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  expected_date TEXT,
  location TEXT NOT NULL,
  location_bn TEXT NOT NULL,
  target_amount NUMERIC(12, 2) DEFAULT 0 NOT NULL,
  raised_amount NUMERIC(12, 2) DEFAULT 0 NOT NULL,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Projects are viewable by everyone" 
ON public.projects FOR SELECT USING (true);

CREATE POLICY "Only authorized admins can insert, update or delete projects" 
ON public.projects FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() AND profiles.role IN ('super_admin', 'admin')
  )
);

-- 3. Blood Donors Table
CREATE TABLE IF NOT EXISTS public.blood_donors (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  full_name_bn TEXT,
  phone TEXT NOT NULL,
  email TEXT,
  blood_group TEXT NOT NULL CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
  district TEXT NOT NULL,
  district_bn TEXT,
  upazila TEXT NOT NULL,
  upazila_bn TEXT,
  last_donation_date DATE,
  is_available BOOLEAN DEFAULT true,
  total_donations INTEGER DEFAULT 0,
  consent_agreed BOOLEAN DEFAULT true NOT NULL,
  verified BOOLEAN DEFAULT true,
  registered_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.blood_donors ENABLE ROW LEVEL SECURITY;

-- Privacy-focused select policy: allow public search on blood group, district, upazila, availability
CREATE POLICY "Public can view donors" 
ON public.blood_donors FOR SELECT USING (consent_agreed = true);

-- Anyone can register as a voluntary donor with consent
CREATE POLICY "Public can register as donor" 
ON public.blood_donors FOR INSERT WITH CHECK (consent_agreed = true);

-- Admin can manage donors
CREATE POLICY "Admins have full access to donors" 
ON public.blood_donors FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() AND profiles.role IN ('super_admin', 'admin')
  )
);

-- 4. Foundation Members Table
CREATE TABLE IF NOT EXISTS public.members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_bn TEXT NOT NULL,
  designation TEXT NOT NULL,
  designation_bn TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('executive', 'advisor', 'coordinator', 'volunteer')),
  bio TEXT NOT NULL,
  bio_bn TEXT NOT NULL,
  image TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  join_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members list is public" 
ON public.members FOR SELECT USING (true);

CREATE POLICY "Only admins can manage members" 
ON public.members FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() AND profiles.role IN ('super_admin', 'admin')
  )
);

-- 5. Donations & Verification Table
CREATE TABLE IF NOT EXISTS public.donations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  donor_name TEXT NOT NULL,
  donor_phone TEXT NOT NULL,
  donor_email TEXT,
  amount NUMERIC(10, 2) NOT NULL,
  method TEXT NOT NULL,
  transaction_id TEXT NOT NULL,
  project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
  is_anonymous BOOLEAN DEFAULT false,
  notes TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can report a donation" 
ON public.donations FOR INSERT WITH CHECK (true);

CREATE POLICY "Only admins can view full donation records" 
ON public.donations FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() AND profiles.role IN ('super_admin', 'admin')
  )
);

-- 6. Site Settings Table
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT single_row CHECK (id = 1)
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Site settings are readable by everyone" 
ON public.site_settings FOR SELECT USING (true);

CREATE POLICY "Only admins can update site settings" 
ON public.site_settings FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() AND profiles.role IN ('super_admin', 'admin')
  )
);
