-- Supabase Initialization Script for 'The Culinary Canvas'

-- 1. Create Dishes Table
CREATE TABLE public.dishes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    price numeric(10, 2) NOT NULL,
    category TEXT NOT NULL,
    tags TEXT[] DEFAULT '{}',
    image TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Profiles Table (Linked to Auth)
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
    first_name TEXT,
    last_name TEXT,
    phone TEXT,
    updated_at TIMESTAMP WITH TIME ZONE
);

-- 3. Create Orders Table
CREATE TABLE public.orders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id),
    total_amount NUMERIC(10, 2) NOT NULL,
    status TEXT DEFAULT 'Preparing' NOT NULL,
    restaurant TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Create Order Items Table
CREATE TABLE public.order_items (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    dish_id UUID REFERENCES public.dishes(id),
    quantity INTEGER NOT NULL DEFAULT 1,
    special_instructions TEXT
);

-- 5. Create Reservations Table
CREATE TABLE public.reservations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id),
    date DATE NOT NULL,
    time TIME NOT NULL,
    guests TEXT NOT NULL,
    special_requests TEXT,
    status TEXT DEFAULT 'Confirmed' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Note: Enable Row Level Security (RLS) on these tables via the Supabase Dashboard
-- after running this script to secure the data.
