-- ============================================================
--  AYUSHMAN PHYSIOFIT — Migration 0001: Core tables
-- ============================================================

-- Enable useful extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── profiles ─────────────────────────────────────────────────────────────
-- One row per auth.users entry. Created automatically via trigger (see 0003).
CREATE TABLE IF NOT EXISTS public.profiles (
  id            uuid        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name     text,
  phone         text,
  email         text,
  avatar_url    text,
  role          text        NOT NULL DEFAULT 'patient'
                              CHECK (role IN ('patient', 'staff', 'admin')),
  is_active     boolean     NOT NULL DEFAULT true,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE public.profiles IS 'One profile per authenticated user. Role controls access.';

-- ─── staff ────────────────────────────────────────────────────────────────
-- Additional info for users with role = 'staff' | 'admin'.
CREATE TABLE IF NOT EXISTS public.staff (
  id            uuid        PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  display_name  text        NOT NULL,
  qualifications text,
  specialties   text[]      DEFAULT '{}',
  bio_en        text,
  bio_te        text,
  photo_url     text,
  languages     text[]      DEFAULT ARRAY['English', 'Telugu'],
  can_do_home   boolean     NOT NULL DEFAULT false,
  can_do_online boolean     NOT NULL DEFAULT false,
  order_index   integer     NOT NULL DEFAULT 0,
  is_visible    boolean     NOT NULL DEFAULT true,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE public.staff IS 'Therapist-specific details for staff/admin profiles.';

-- ─── patients ─────────────────────────────────────────────────────────────
-- Patient records. Matched by phone. user_id is set if they create an account.
CREATE TABLE IF NOT EXISTS public.patients (
  id              uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid        REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name       text        NOT NULL,
  phone           text        NOT NULL,
  email           text,
  date_of_birth   date,
  gender          text        CHECK (gender IN ('male', 'female', 'other', 'prefer_not_to_say')),
  address         text,
  conditions      text[]      DEFAULT '{}',
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT patients_phone_unique UNIQUE (phone)
);
COMMENT ON TABLE public.patients IS
  'Patient records. Exists independently of auth — created on first booking. ' ||
  'Linked to auth.users via user_id when patient creates an account. ' ||
  'Structured for future AI summary feature at top of patient profile.';

-- ─── clinic_settings ──────────────────────────────────────────────────────
-- Single row (enforced by CHECK). Admin edits via site editor.
CREATE TABLE IF NOT EXISTS public.clinic_settings (
  id                        integer     PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  clinic_name               text        NOT NULL DEFAULT 'Ayushman Physiofit Rehab Center',
  tagline_en                text        DEFAULT 'Healing You Back to Life',
  tagline_te                text        DEFAULT 'మీ జీవితాన్ని మళ్ళీ చురుకుగా మార్చడం',
  phone                     text        DEFAULT '+91 [PHONE]',
  whatsapp                  text        DEFAULT '+91 [WHATSAPP]',
  email                     text        DEFAULT 'info@ayushmanphysiofit.com',
  address_en                text        DEFAULT '[Street Address], [City], Andhra Pradesh — [PIN]',
  address_te                text        DEFAULT '[వీధి చిరునామా], [నగరం], ఆంధ్రప్రదేశ్ — [పిన్]',
  city                      text        DEFAULT '[City]',
  state                     text        DEFAULT 'Andhra Pradesh',
  pin                       text        DEFAULT '[PIN]',
  google_maps_url           text,
  google_place_id           text,
  -- Working hours: { "mon": {"open":"09:00","close":"19:00"}, "sun": null }
  working_hours             jsonb       NOT NULL DEFAULT '{"mon":{"open":"09:00","close":"19:00"},"tue":{"open":"09:00","close":"19:00"},"wed":{"open":"09:00","close":"19:00"},"thu":{"open":"09:00","close":"19:00"},"fri":{"open":"09:00","close":"19:00"},"sat":{"open":"09:00","close":"14:00"},"sun":null}',
  slot_duration_minutes     integer     NOT NULL DEFAULT 45,
  advance_amount            numeric,       -- NULL = advance payments disabled
  instagram_url             text,
  facebook_url              text,
  youtube_url               text,
  updated_at                timestamptz NOT NULL DEFAULT now(),
  updated_by                uuid        REFERENCES public.profiles(id) ON DELETE SET NULL
);
COMMENT ON TABLE public.clinic_settings IS 'Single-row settings table for the clinic. Enforced by CHECK (id = 1).';

-- ─── blocked_dates ────────────────────────────────────────────────────────
-- Holidays and clinic closures. Slots on these dates are unavailable.
CREATE TABLE IF NOT EXISTS public.blocked_dates (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  date        date        NOT NULL UNIQUE,
  reason      text,
  created_at  timestamptz NOT NULL DEFAULT now()
);
