-- =============================================
-- Flower Store — Supabase Schema
-- Run this in the Supabase SQL editor
-- =============================================

-- Products table
create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  price numeric(10,2) not null,
  description text not null,
  category text not null,
  image text not null,
  badge text not null default '',
  rating numeric(3,1) not null default 4.5,
  reviews integer not null default 0,
  created_at timestamptz not null default now()
);

-- Settings table — single row, stored as JSON blob
create table public.settings (
  id integer primary key default 1,
  data jsonb not null default '{}',
  constraint settings_single_row check (id = 1)
);

-- Orders table
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text unique,
  customer_name text not null,
  customer_email text not null,
  customer_address text not null,
  customer_city text not null,
  customer_postcode text not null,
  items jsonb not null,
  subtotal numeric(10,2) not null,
  delivery_fee numeric(10,2) not null,
  total numeric(10,2) not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- =============================================
-- Row Level Security
-- =============================================

alter table public.products enable row level security;
alter table public.settings enable row level security;
alter table public.orders enable row level security;

-- Products: public read, authenticated write
create policy "Anyone can read products"
  on public.products for select to anon, authenticated using (true);

create policy "Authenticated users can manage products"
  on public.products for all to authenticated using (true) with check (true);

-- Settings: public read, authenticated write
create policy "Anyone can read settings"
  on public.settings for select to anon, authenticated using (true);

create policy "Authenticated users can update settings"
  on public.settings for update to authenticated using (true) with check (true);

-- Orders: only authenticated (admin) can read; service_role inserts
create policy "Authenticated users can read orders"
  on public.orders for select to authenticated using (true);

create policy "Service role can manage orders"
  on public.orders for all to service_role using (true);

-- =============================================
-- Storage bucket for product images
-- =============================================

insert into storage.buckets (id, name, public)
  values ('flower-images', 'flower-images', true)
  on conflict (id) do nothing;

create policy "Public read flower images"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'flower-images');

create policy "Authenticated upload flower images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'flower-images');

create policy "Authenticated delete flower images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'flower-images');

-- =============================================
-- Seed data
-- =============================================

insert into public.settings (id, data) values (1, '{
  "heroTag": "Fresh & Beautiful",
  "heroTitle": "Flowers that\nspeak from\nthe heart",
  "heroSubtitle": "Hand-crafted bouquets and arrangements delivered fresh to your door, for every occasion.",
  "heroPrimaryBtn": "Shop Now",
  "heroSecondaryBtn": "View All",
  "heroImage": "https://images.unsplash.com/photo-1487530811015-780c1d06c5ef?w=700&q=80",
  "bannerTitle": "Send flowers today",
  "bannerSubtitle": "Free delivery on orders over $60",
  "bannerBtn": "Shop the Collection",
  "freeDeliveryThreshold": 60,
  "deliveryFee": 9.99,
  "storeName": "Bloom & Co",
  "storeTagline": "Fresh Flowers Delivered"
}'::jsonb) on conflict (id) do nothing;

insert into public.products (name, slug, price, description, category, image, badge, rating, reviews) values
  ('Blush Rose Bouquet', 'blush-rose-bouquet', 250, 'A stunning bouquet of blush pink roses, perfect for romance and special occasions. Hand-tied with premium satin ribbon.', 'Roses', 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600&q=80', 'Bestseller', 4.5, 128),
  ('Classic Red Roses', 'classic-red-roses', 280, 'Timeless red roses in elegant wrapping — the ultimate expression of love and passion.', 'Roses', 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&q=80', '', 4.5, 96),
  ('Dreamy Mixed Bouquet', 'dreamy-mixed-bouquet', 320, 'A dreamy blend of seasonal blooms in soft pinks, whites, and creams. Handcrafted for every occasion.', 'Mixed', 'https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?w=600&q=80', '', 4.5, 87),
  ('Sunny Sunflowers', 'sunny-sunflowers', 240, 'Bright and cheerful sunflowers to light up any room. A stunning arrangement of 10 fresh sunflowers.', 'Sunflowers', 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&q=80', '', 4.5, 63),
  ('Pure White Elegance', 'pure-white-elegance', 260, 'Graceful white lilies symbolizing purity and elegance. Ideal for weddings, condolences, or simply to impress.', 'Lilies', 'https://images.unsplash.com/photo-1606041011872-596597976b25?w=600&q=80', '', 4.5, 52),
  ('Pink Peony Bliss', 'pink-peony-bliss', 360, 'Lush, fragrant pink peonies that make any space feel luxurious. Limited seasonal availability.', 'Peonies', 'https://images.unsplash.com/photo-1510662145379-13537db782dc?w=600&q=80', 'Limited', 4.0, 41),
  ('Lavender Dreams', 'lavender-dreams', 180, 'Dried lavender bundles with a calming scent. Perfect for home decor, gifts, or aromatherapy.', 'Dried', 'https://images.unsplash.com/photo-1550159930-40066082a4fc?w=600&q=80', '', 4.0, 35),
  ('Tropical Paradise', 'tropical-paradise', 380, 'Exotic birds of paradise, heliconias, and tropical foliage. A bold statement arrangement.', 'Tropical', 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=600&q=80', '', 4.5, 29);
