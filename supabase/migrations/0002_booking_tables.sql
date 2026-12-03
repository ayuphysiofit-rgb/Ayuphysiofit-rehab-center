-- ============================================================
--  AYUSHMAN PHYSIOFIT — Migration 0002: Booking & operational tables
-- ============================================================

-- ─── services ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.services (
  id                  uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  category            text        NOT NULL
                                    CHECK (category IN (
                                      'orthopedic', 'neuro', 'pediatric',
                                      'geriatric', 'home_visit', 'online'
                                    )),
  slug                text        NOT NULL UNIQUE,
  name_en             text        NOT NULL,
  name_te             text,
  description_en      text,
  description_te      text,
  conditions_en       text[]      DEFAULT '{}',
  conditions_te       text[]      DEFAULT '{}',
  what_to_expect_en   text,
  what_to_expect_te   text,
  typical_sessions    integer,
  price_per_session   numeric,       -- NULL = price not shown
  package_sessions    integer,
  package_price       numeric,       -- NULL = no package
  is_active           boolean     NOT NULL DEFAULT true,
  order_index         integer     NOT NULL DEFAULT 0,
  icon                text,          -- Lucide icon name or emoji
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE public.services IS
  'Clinic services. price_per_session / package_price NULL = price not displayed (spec requirement).';

-- ─── bookings ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.bookings (
  id                  uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id          uuid        NOT NULL REFERENCES public.patients(id) ON DELETE RESTRICT,
  service_id          uuid        REFERENCES public.services(id) ON DELETE SET NULL,
  staff_id            uuid        REFERENCES public.staff(id) ON DELETE SET NULL,
  booking_date        date        NOT NULL,
  start_time          time        NOT NULL,
  end_time            time        NOT NULL,
  visit_type          text        NOT NULL DEFAULT 'clinic'
                                    CHECK (visit_type IN ('clinic', 'home', 'online')),
  status              text        NOT NULL DEFAULT 'pending'
                                    CHECK (status IN (
                                      'pending', 'confirmed', 'cancelled',
                                      'completed', 'no_show', 'rescheduled'
                                    )),
  patient_notes       text,          -- optional notes from patient
  staff_summary       text,          -- brief internal summary
  consent_given       boolean     NOT NULL DEFAULT false,
  consent_at          timestamptz,
  is_new_patient      boolean     NOT NULL DEFAULT false,
  advance_paid        numeric,
  payment_status      text        NOT NULL DEFAULT 'none'
                                    CHECK (payment_status IN ('none', 'pending', 'paid', 'refunded')),
  razorpay_order_id   text,
  razorpay_payment_id text,
  reminder_sent       boolean     NOT NULL DEFAULT false,
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE public.bookings IS 'Appointment bookings. Central operational table.';

CREATE INDEX IF NOT EXISTS bookings_patient_id_idx    ON public.bookings(patient_id);
CREATE INDEX IF NOT EXISTS bookings_booking_date_idx  ON public.bookings(booking_date);
CREATE INDEX IF NOT EXISTS bookings_status_idx        ON public.bookings(status);
CREATE INDEX IF NOT EXISTS bookings_staff_id_idx      ON public.bookings(staff_id);

-- ─── visit_notes ──────────────────────────────────────────────────────────
-- Private staff notes per booking. Never visible to patients.
CREATE TABLE IF NOT EXISTS public.visit_notes (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id  uuid        NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  patient_id  uuid        NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  author_id   uuid        NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  content     text        NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE public.visit_notes IS 'Private staff notes per visit. Staff-only access.';

CREATE INDEX IF NOT EXISTS visit_notes_patient_id_idx ON public.visit_notes(patient_id);
CREATE INDEX IF NOT EXISTS visit_notes_booking_id_idx ON public.visit_notes(booking_id);

-- ─── reports ──────────────────────────────────────────────────────────────
-- Uploaded X-rays, MRI scans, PDFs. Stored in private Supabase Storage bucket.
CREATE TABLE IF NOT EXISTS public.reports (
  id              uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id      uuid        REFERENCES public.bookings(id) ON DELETE SET NULL,
  patient_id      uuid        NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  file_path       text        NOT NULL,  -- path in 'reports' storage bucket
  file_name       text        NOT NULL,
  file_type       text,                  -- MIME type
  file_size_bytes integer,
  uploaded_by     uuid        REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at      timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE public.reports IS
  'Medical reports in private Supabase Storage. Accessed via signed URLs only.';

CREATE INDEX IF NOT EXISTS reports_patient_id_idx ON public.reports(patient_id);

-- ─── payments ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.payments (
  id                    uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id            uuid        NOT NULL REFERENCES public.bookings(id) ON DELETE RESTRICT,
  amount                numeric     NOT NULL,
  currency              text        NOT NULL DEFAULT 'INR',
  payment_method        text,
  status                text        NOT NULL DEFAULT 'pending'
                                      CHECK (status IN ('pending', 'captured', 'failed', 'refunded')),
  razorpay_order_id     text,
  razorpay_payment_id   text        UNIQUE,
  razorpay_signature    text,
  metadata              jsonb,
  created_at            timestamptz NOT NULL DEFAULT now(),
  updated_at            timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE public.payments IS 'Razorpay payment records. Updated via webhook.';

-- ─── notification_log ─────────────────────────────────────────────────────
-- Every notification attempt is logged here, even when no provider is configured.
CREATE TABLE IF NOT EXISTS public.notification_log (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  type        text        NOT NULL CHECK (type IN ('whatsapp', 'sms', 'email')),
  provider    text,                  -- 'whatsapp_cloud', 'msg91', 'resend', 'log'
  recipient   text        NOT NULL,  -- phone or email
  subject     text,
  status      text        NOT NULL CHECK (status IN ('sent', 'failed', 'skipped')),
  error       text,
  metadata    jsonb,
  booking_id  uuid        REFERENCES public.bookings(id) ON DELETE SET NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE public.notification_log IS
  'Audit log of all notification attempts. Logged even when provider keys are absent.';

CREATE INDEX IF NOT EXISTS notification_log_booking_id_idx ON public.notification_log(booking_id);
