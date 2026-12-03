-- ============================================================
--  AYUSHMAN PHYSIOFIT — Migration 0006: Storage buckets
-- ============================================================
-- Run this after connecting to your Supabase project.
-- Storage policies use the same helper functions as table RLS.
-- ============================================================

-- ─── images bucket (PUBLIC) ───────────────────────────────────────────────
-- Stores: gallery photos, blog covers, team photos, site images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'images',
  'images',
  true,
  10485760,   -- 10 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
ON CONFLICT (id) DO NOTHING;

-- Anyone can read images (bucket is public, so this is for direct access)
CREATE POLICY IF NOT EXISTS "images_public_select"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'images');

-- Only admins can upload/update/delete
CREATE POLICY IF NOT EXISTS "images_admin_insert"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'images' AND public.is_admin());

CREATE POLICY IF NOT EXISTS "images_admin_update"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'images' AND public.is_admin());

CREATE POLICY IF NOT EXISTS "images_admin_delete"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'images' AND public.is_admin());

-- ─── reports bucket (PRIVATE) ─────────────────────────────────────────────
-- Stores: patient X-rays, MRI scans, PDF reports
-- Never publicly accessible — always served via signed URLs
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'reports',
  'reports',
  false,
  52428800,   -- 50 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf',
        'application/dicom', 'image/dicom']
)
ON CONFLICT (id) DO NOTHING;

-- Staff can read all reports
CREATE POLICY IF NOT EXISTS "reports_staff_select"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'reports'
    AND public.is_staff()
  );

-- Patients can read their own reports (path starts with their patient_id)
-- Path convention: reports/{patient_id}/{booking_id}/{filename}
CREATE POLICY IF NOT EXISTS "reports_patient_select"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'reports'
    AND EXISTS (
      SELECT 1 FROM public.patients p
      WHERE p.user_id = auth.uid()
        AND (storage.foldername(name))[1] = p.id::text
    )
  );

-- Anyone can upload a report at booking time (server uses service-role for uploads)
-- Direct anon uploads allowed with size/type limits set on the bucket
CREATE POLICY IF NOT EXISTS "reports_insert_all"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'reports');

-- Only staff can delete reports
CREATE POLICY IF NOT EXISTS "reports_delete_staff"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'reports' AND public.is_staff());
