-- EasyFinance Database Migration
-- Execute this in your Supabase SQL Editor

-- 1. Profiles Table (Extends Auth.Users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name text,
  monthly_income numeric DEFAULT 0,
  financial_goal text,
  onboarding_completed boolean DEFAULT false,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- 2. Categories Table
CREATE TABLE IF NOT EXISTS public.categories (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE,
  name text NOT NULL,
  icon text,
  color text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view global or own categories" ON public.categories FOR SELECT USING (user_id IS NULL OR auth.uid() = user_id);
CREATE POLICY "Users can manage own categories" ON public.categories FOR ALL USING (auth.uid() = user_id);

-- 3. Transactions Table
CREATE TABLE IF NOT EXISTS public.transactions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  category_id uuid REFERENCES public.categories ON DELETE SET NULL,
  label text NOT NULL,
  amount numeric NOT NULL,
  type text CHECK (type IN ('income', 'expense')) NOT NULL,
  date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own transactions" ON public.transactions FOR ALL USING (auth.uid() = user_id);

-- 4. Bills Table
CREATE TABLE IF NOT EXISTS public.bills (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  category_id uuid REFERENCES public.categories ON DELETE SET NULL,
  label text NOT NULL,
  amount numeric NOT NULL,
  due_date date NOT NULL,
  status text CHECK (status IN ('paid', 'pending', 'upcoming')) DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.bills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own bills" ON public.bills FOR ALL USING (auth.uid() = user_id);

-- Default Data
INSERT INTO public.categories (name, icon, color) VALUES
  ('Alimentação', 'restaurant', 'bg-primary'),
  ('Moradia', 'home', 'bg-primary-container'),
  ('Transporte', 'directions_car', 'bg-secondary'),
  ('Saúde', 'medical_services', 'bg-error'),
  ('Lazer', 'sports_esports', 'bg-tertiary'),
  ('Renda', 'payments', 'bg-secondary-container')
ON CONFLICT DO NOTHING;

-- 5. Goals Table
CREATE TABLE IF NOT EXISTS public.goals (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  target_amount numeric NOT NULL,
  current_amount numeric DEFAULT 0,
  icon text,
  color text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.goals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own goals" ON public.goals FOR ALL USING (auth.uid() = user_id);
