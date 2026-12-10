-- Database tables for when the demo moves from the JSON file to Supabase (Postgres).
-- Not used yet. Paste into the Supabase SQL editor when you are ready.
-- Matches the types in src/lib/db.ts.

create table shops (
  slug text primary key,
  name text not null,
  niche text,
  color text not null default '#1f2a37',
  stamps_needed int not null default 8,
  welcome_stamps int not null default 1,
  reward_en text not null,
  reward_vi text not null,
  staff_pin_hash text not null,   -- store a hash, never the plain PIN
  owner_user_id uuid,             -- the owner's Supabase Auth account
  tap_cooldown_minutes int not null default 240,
  created_at timestamptz not null default now()
);

create table customers (
  id text primary key,            -- long random id, used in the card link and QR
  shop_slug text not null references shops(slug) on delete cascade,
  name text not null,
  phone text not null,
  sms_opt_in boolean not null default false,
  sms_opt_in_at timestamptz,      -- keep proof of consent for texting rules
  lang text not null default 'en' check (lang in ('en', 'vi')),
  member_code text not null unique,
  stamps int not null default 0,
  rewards_redeemed int not null default 0,
  joined_at timestamptz not null default now(),
  last_stamp_at timestamptz,
  unique (shop_slug, phone)
);

create table events (
  id bigint generated always as identity primary key,
  shop_slug text not null references shops(slug) on delete cascade,
  customer_id text not null references customers(id) on delete cascade,
  type text not null check (type in ('join', 'stamp', 'redeem')),
  source text not null check (source in ('tap', 'staff', 'join')),
  at timestamptz not null default now()
);
create index events_shop_at on events (shop_slug, at desc);

-- For NTAG 424 DNA stickers: remember the last tap counter so a copied link can't be reused.
create table nfc_tags (
  uid text primary key,
  shop_slug text not null references shops(slug) on delete cascade,
  last_counter int not null default 0
);

-- Turn on row level security; the app's server talks to the database with the service key.
alter table shops enable row level security;
alter table customers enable row level security;
alter table events enable row level security;
alter table nfc_tags enable row level security;
