-- ============================================================
--  AYUSHMAN PHYSIOFIT — Migration 0004: Functions & triggers
-- ============================================================

-- ─── Role helpers (used in RLS policies) ──────────────────────────────────
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid()
$$;

CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('staff', 'admin') AND is_active = true
  )
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin' AND is_active = true
  )
$$;

-- ─── Auto-create profile on sign-up ───────────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.email,
    'patient'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─── Auto-link patient record when user signs up ──────────────────────────
-- If a patient record exists with the same email, link it to the new user.
CREATE OR REPLACE FUNCTION public.handle_patient_link_on_signup()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.patients
  SET user_id = NEW.id, updated_at = now()
  WHERE email = NEW.email AND user_id IS NULL;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_link_patient ON auth.users;
CREATE TRIGGER on_auth_user_link_patient
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_patient_link_on_signup();

-- ─── updated_at auto-timestamp ────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Apply to all tables with updated_at
DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'profiles', 'staff', 'patients', 'clinic_settings',
    'services', 'bookings', 'visit_notes', 'payments',
    'team_members', 'faqs', 'exercise_videos', 'blog_posts', 'site_content'
  ]
  LOOP
    EXECUTE format('
      DROP TRIGGER IF EXISTS set_%I_updated_at ON public.%I;
      CREATE TRIGGER set_%I_updated_at
        BEFORE UPDATE ON public.%I
        FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
    ', t, t, t, t);
  END LOOP;
END;
$$;

-- ─── get_available_slots RPC ──────────────────────────────────────────────
-- Returns available time slots for a given date and service.
-- Called from the booking form. Returns [] if clinic is closed that day.
CREATE OR REPLACE FUNCTION public.get_available_slots(
  p_date          date,
  p_service_id    uuid DEFAULT NULL
)
RETURNS TABLE (slot_start time, slot_end time, is_available boolean)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_settings      record;
  v_day_abbr      text;
  v_day_hours     jsonb;
  v_open_time     time;
  v_close_time    time;
  v_slot_mins     integer;
  v_current       time;
BEGIN
  -- Fetch settings
  SELECT * INTO v_settings FROM public.clinic_settings WHERE id = 1;
  v_slot_mins := COALESCE(v_settings.slot_duration_minutes, 45);

  -- Day of week abbreviation (lowercase mon/tue/.../sun)
  v_day_abbr := lower(to_char(p_date, 'Dy'));

  -- Check if blocked
  IF EXISTS (SELECT 1 FROM public.blocked_dates WHERE date = p_date) THEN
    RETURN; -- empty result = clinic closed
  END IF;

  -- Get hours for this weekday
  v_day_hours := v_settings.working_hours -> v_day_abbr;

  -- NULL entry means clinic is closed that day
  IF v_day_hours IS NULL THEN
    RETURN;
  END IF;

  v_open_time  := (v_day_hours->>'open')::time;
  v_close_time := (v_day_hours->>'close')::time;
  v_current    := v_open_time;

  WHILE v_current + (v_slot_mins || ' minutes')::interval <= v_close_time LOOP
    slot_start    := v_current;
    slot_end      := v_current + (v_slot_mins || ' minutes')::interval;
    is_available  := NOT EXISTS (
      SELECT 1 FROM public.bookings b
      WHERE b.booking_date = p_date
        AND b.status NOT IN ('cancelled', 'rescheduled')
        AND b.start_time < slot_end
        AND b.end_time   > slot_start
    );
    RETURN NEXT;
    v_current := slot_end;
  END LOOP;
END;
$$;
