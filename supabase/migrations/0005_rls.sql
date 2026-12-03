-- ============================================================
--  AYUSHMAN PHYSIOFIT — Migration 0005: Row Level Security
-- ============================================================
-- Every table has RLS enabled. Policies use the helper functions
-- from 0004 (is_staff(), is_admin()) to avoid repetition.
-- Service-role key (used only in server code) bypasses RLS.
-- ============================================================

-- ─── profiles ─────────────────────────────────────────────────────────────
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_select_own"      ON public.profiles FOR SELECT
  USING (id = auth.uid() OR public.is_staff());

CREATE POLICY "profiles_update_own"      ON public.profiles FOR UPDATE
  USING (id = auth.uid() OR public.is_admin())
  WITH CHECK (id = auth.uid() OR public.is_admin());

CREATE POLICY "profiles_insert_trigger"  ON public.profiles FOR INSERT
  WITH CHECK (id = auth.uid());     -- trigger inserts with SECURITY DEFINER, bypasses this

-- ─── staff ────────────────────────────────────────────────────────────────
ALTER TABLE public.staff ENABLE ROW LEVEL SECURITY;

CREATE POLICY "staff_select_staff"   ON public.staff FOR SELECT  USING (public.is_staff());
CREATE POLICY "staff_insert_admin"   ON public.staff FOR INSERT  WITH CHECK (public.is_admin());
CREATE POLICY "staff_update_admin"   ON public.staff FOR UPDATE  USING (public.is_admin());
CREATE POLICY "staff_delete_admin"   ON public.staff FOR DELETE  USING (public.is_admin());

-- ─── patients ─────────────────────────────────────────────────────────────
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "patients_select"  ON public.patients FOR SELECT
  USING (user_id = auth.uid() OR public.is_staff());

CREATE POLICY "patients_insert_staff" ON public.patients FOR INSERT
  WITH CHECK (public.is_staff());   -- guests create via RPC with service role

CREATE POLICY "patients_update_staff" ON public.patients FOR UPDATE
  USING (public.is_staff());

-- ─── clinic_settings ──────────────────────────────────────────────────────
ALTER TABLE public.clinic_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "settings_select_all"    ON public.clinic_settings FOR SELECT  USING (true);
CREATE POLICY "settings_update_admin"  ON public.clinic_settings FOR UPDATE  USING (public.is_admin());

-- ─── blocked_dates ────────────────────────────────────────────────────────
ALTER TABLE public.blocked_dates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blocked_dates_select_all"   ON public.blocked_dates FOR SELECT  USING (true);
CREATE POLICY "blocked_dates_write_admin"  ON public.blocked_dates FOR INSERT  WITH CHECK (public.is_admin());
CREATE POLICY "blocked_dates_delete_admin" ON public.blocked_dates FOR DELETE  USING (public.is_admin());

-- ─── services ─────────────────────────────────────────────────────────────
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "services_select_active"  ON public.services FOR SELECT
  USING (is_active = true OR public.is_staff());

CREATE POLICY "services_insert_admin"   ON public.services FOR INSERT  WITH CHECK (public.is_admin());
CREATE POLICY "services_update_admin"   ON public.services FOR UPDATE  USING (public.is_admin());
CREATE POLICY "services_delete_admin"   ON public.services FOR DELETE  USING (public.is_admin());

-- ─── bookings ─────────────────────────────────────────────────────────────
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Patients see their own bookings (via patient → user_id join)
CREATE POLICY "bookings_select" ON public.bookings FOR SELECT
  USING (
    public.is_staff()
    OR EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = patient_id AND p.user_id = auth.uid()
    )
  );

-- Anyone can create a booking (guests create via RPC with service role)
CREATE POLICY "bookings_insert_all"  ON public.bookings FOR INSERT  WITH CHECK (true);

-- Patients can update status (cancel only). Staff can update everything.
CREATE POLICY "bookings_update" ON public.bookings FOR UPDATE
  USING (
    public.is_staff()
    OR EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = patient_id AND p.user_id = auth.uid()
    )
  );

CREATE POLICY "bookings_delete_admin" ON public.bookings FOR DELETE  USING (public.is_admin());

-- ─── visit_notes ──────────────────────────────────────────────────────────
ALTER TABLE public.visit_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notes_select_staff"  ON public.visit_notes FOR SELECT  USING (public.is_staff());
CREATE POLICY "notes_insert_staff"  ON public.visit_notes FOR INSERT  WITH CHECK (public.is_staff());
CREATE POLICY "notes_update_author" ON public.visit_notes FOR UPDATE
  USING (author_id = auth.uid() OR public.is_admin());
CREATE POLICY "notes_delete_admin"  ON public.visit_notes FOR DELETE  USING (public.is_admin());

-- ─── reports ──────────────────────────────────────────────────────────────
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "reports_select" ON public.reports FOR SELECT
  USING (
    public.is_staff()
    OR EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.id = patient_id AND p.user_id = auth.uid()
    )
  );

CREATE POLICY "reports_insert_all"   ON public.reports FOR INSERT  WITH CHECK (true);
CREATE POLICY "reports_delete_admin" ON public.reports FOR DELETE  USING (public.is_admin());

-- ─── payments ─────────────────────────────────────────────────────────────
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "payments_select" ON public.payments FOR SELECT
  USING (
    public.is_staff()
    OR EXISTS (
      SELECT 1 FROM public.bookings b
      JOIN public.patients p ON p.id = b.patient_id
      WHERE b.id = booking_id AND p.user_id = auth.uid()
    )
  );

-- Payments are created/updated only by server-side webhook (service role)
CREATE POLICY "payments_insert_admin" ON public.payments FOR INSERT  WITH CHECK (public.is_admin());
CREATE POLICY "payments_update_admin" ON public.payments FOR UPDATE  USING (public.is_admin());

-- ─── notification_log ─────────────────────────────────────────────────────
ALTER TABLE public.notification_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notif_log_select_admin" ON public.notification_log FOR SELECT  USING (public.is_admin());
-- INSERT done only by service-role key — no policy needed (bypasses RLS)

-- ─── team_members ─────────────────────────────────────────────────────────
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "team_select_visible"  ON public.team_members FOR SELECT
  USING (is_visible = true OR public.is_staff());

CREATE POLICY "team_write_admin"     ON public.team_members FOR INSERT  WITH CHECK (public.is_admin());
CREATE POLICY "team_update_admin"    ON public.team_members FOR UPDATE  USING (public.is_admin());
CREATE POLICY "team_delete_admin"    ON public.team_members FOR DELETE  USING (public.is_admin());

-- ─── gallery ──────────────────────────────────────────────────────────────
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;

CREATE POLICY "gallery_select_visible"  ON public.gallery FOR SELECT
  USING (is_visible = true OR public.is_staff());

CREATE POLICY "gallery_write_admin"     ON public.gallery FOR INSERT  WITH CHECK (public.is_admin());
CREATE POLICY "gallery_update_admin"    ON public.gallery FOR UPDATE  USING (public.is_admin());
CREATE POLICY "gallery_delete_admin"    ON public.gallery FOR DELETE  USING (public.is_admin());

-- ─── faqs ─────────────────────────────────────────────────────────────────
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "faqs_select_visible"  ON public.faqs FOR SELECT
  USING (is_visible = true OR public.is_staff());

CREATE POLICY "faqs_write_admin"     ON public.faqs FOR INSERT  WITH CHECK (public.is_admin());
CREATE POLICY "faqs_update_admin"    ON public.faqs FOR UPDATE  USING (public.is_admin());
CREATE POLICY "faqs_delete_admin"    ON public.faqs FOR DELETE  USING (public.is_admin());

-- ─── exercise_videos ──────────────────────────────────────────────────────
ALTER TABLE public.exercise_videos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "videos_select_visible"  ON public.exercise_videos FOR SELECT
  USING (is_visible = true OR public.is_staff());

CREATE POLICY "videos_write_admin"     ON public.exercise_videos FOR INSERT  WITH CHECK (public.is_admin());
CREATE POLICY "videos_update_admin"    ON public.exercise_videos FOR UPDATE  USING (public.is_admin());
CREATE POLICY "videos_delete_admin"    ON public.exercise_videos FOR DELETE  USING (public.is_admin());

-- ─── blog_posts ───────────────────────────────────────────────────────────
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blog_select" ON public.blog_posts FOR SELECT
  USING (status = 'published' OR public.is_staff());

CREATE POLICY "blog_write_admin"   ON public.blog_posts FOR INSERT  WITH CHECK (public.is_admin());
CREATE POLICY "blog_update_admin"  ON public.blog_posts FOR UPDATE  USING (public.is_admin());
CREATE POLICY "blog_delete_admin"  ON public.blog_posts FOR DELETE  USING (public.is_admin());

-- ─── site_content ─────────────────────────────────────────────────────────
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "content_select_all"   ON public.site_content FOR SELECT  USING (true);
CREATE POLICY "content_write_admin"  ON public.site_content FOR INSERT  WITH CHECK (public.is_admin());
CREATE POLICY "content_update_admin" ON public.site_content FOR UPDATE  USING (public.is_admin());
CREATE POLICY "content_delete_admin" ON public.site_content FOR DELETE  USING (public.is_admin());
