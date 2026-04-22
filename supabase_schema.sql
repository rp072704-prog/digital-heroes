-- Supabase Database Schema for Digital Heroes

CREATE TYPE user_role AS ENUM ('user', 'admin');
CREATE TYPE subscription_plan AS ENUM ('monthly', 'yearly', 'none');
CREATE TYPE draw_status AS ENUM ('pending', 'simulated', 'published');

CREATE TABLE charities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    website TEXT,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Users table extending auth.users is best
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    role user_role DEFAULT 'user',
    charity_id UUID REFERENCES charities(id) ON DELETE SET NULL,
    contribution_percentage INTEGER DEFAULT 10,
    stripe_customer_id TEXT,
    subscription_status TEXT DEFAULT 'inactive',
    subscription_plan subscription_plan DEFAULT 'none',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    score INTEGER NOT NULL CHECK (score >= 1 AND score <= 45),
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, date)
);

CREATE TABLE draws (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    month_year TEXT NOT NULL UNIQUE, -- e.g. "03-2026"
    logic_type TEXT DEFAULT 'random',
    winning_numbers INTEGER[] DEFAULT '{}',
    status draw_status DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE prize_pools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    draw_id UUID REFERENCES draws(id) ON DELETE CASCADE,
    total_pool DECIMAL NOT NULL DEFAULT 0,
    match_5_pool DECIMAL NOT NULL DEFAULT 0,
    match_4_pool DECIMAL NOT NULL DEFAULT 0,
    match_3_pool DECIMAL NOT NULL DEFAULT 0,
    jackpot_rollover DECIMAL NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(draw_id)
);

CREATE TABLE winners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    draw_id UUID REFERENCES draws(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    match_type INTEGER NOT NULL CHECK (match_type IN (3, 4, 5)),
    prize_amount DECIMAL NOT NULL DEFAULT 0,
    proof_image_url TEXT,
    status TEXT DEFAULT 'pending', -- pending, approved, paid
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Note: In a production app, we would enable RLS here.
-- For this prototype, we will allow inserts and updates via the Service Role key in the Next.js API, 
-- and allow public reads for certain tables so we don't have to battle RLS locally for testing.

-- Function to handle new user registration automatically via trigger
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Insert dummy charities
INSERT INTO charities (name, description, featured) VALUES 
('Golf for Good', 'Supporting youth golf programs.', true),
('Green Earth Action', 'Planting trees and reducing carbon footprints.', false),
('Healthcare Heroes', 'Providing medical aid to families in need.', true);
