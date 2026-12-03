-- ============================================================
--  AYUSHMAN PHYSIOFIT — Migration 0003: Content tables
-- ============================================================

-- ─── team_members ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.team_members (
  id              uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id        uuid        REFERENCES public.staff(id) ON DELETE SET NULL,
  name_en         text        NOT NULL,
  name_te         text,
  role_en         text,
  role_te         text,
  qualifications  text,
  specialties     text[]      DEFAULT '{}',
  languages       text[]      DEFAULT ARRAY['English', 'Telugu'],
  bio_en          text,
  bio_te          text,
  photo_url       text,
  order_index     integer     NOT NULL DEFAULT 0,
  is_visible      boolean     NOT NULL DEFAULT true,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- ─── gallery ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.gallery (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  caption_en  text,
  caption_te  text,
  alt_text    text        NOT NULL DEFAULT '',
  image_url   text        NOT NULL,
  category    text        DEFAULT 'clinic',
  order_index integer     NOT NULL DEFAULT 0,
  is_visible  boolean     NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- ─── faqs ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.faqs (
  id              uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  question_en     text        NOT NULL,
  question_te     text,
  answer_en       text        NOT NULL,
  answer_te       text,
  topic           text        DEFAULT 'general',
  order_index     integer     NOT NULL DEFAULT 0,
  is_visible      boolean     NOT NULL DEFAULT true,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- ─── exercise_videos ──────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.exercise_videos (
  id                  uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en            text        NOT NULL,
  title_te            text,
  description_en      text,
  description_te      text,
  video_url           text        NOT NULL,  -- YouTube/Vimeo embed URL
  thumbnail_url       text,
  body_area           text,                  -- 'neck', 'back', 'shoulder', 'knee', 'general'
  conditions          text[]      DEFAULT '{}',
  difficulty          text        DEFAULT 'beginner'
                                    CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  duration_minutes    integer,
  order_index         integer     NOT NULL DEFAULT 0,
  is_visible          boolean     NOT NULL DEFAULT true,
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);

-- ─── blog_posts ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id                    uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                  text        NOT NULL UNIQUE,
  title_en              text        NOT NULL,
  title_te              text,
  excerpt_en            text,
  excerpt_te            text,
  content_en            text,       -- Tiptap JSON or HTML
  content_te            text,
  cover_image_url       text,
  author_id             uuid        REFERENCES public.profiles(id) ON DELETE SET NULL,
  status                text        NOT NULL DEFAULT 'draft'
                                      CHECK (status IN ('draft', 'published')),
  published_at          timestamptz,
  seo_title_en          text,
  seo_description_en    text,
  seo_title_te          text,
  seo_description_te    text,
  created_at            timestamptz NOT NULL DEFAULT now(),
  updated_at            timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE public.blog_posts IS
  'Blog articles. Rich-text content managed in Staff → Site Editor.';

-- ─── site_content ─────────────────────────────────────────────────────────
-- Editable text for every public section. Edited in Staff → Site Editor.
-- Public pages fall back to messages/*.json when this table is empty or
-- Supabase is not configured.
CREATE TABLE IF NOT EXISTS public.site_content (
  id              uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  section         text        NOT NULL,   -- e.g. 'home', 'about', 'services'
  key             text        NOT NULL,   -- e.g. 'heroHeadline', 'whyTitle'
  value_en        text,
  value_te        text,
  content_type    text        NOT NULL DEFAULT 'text'
                                CHECK (content_type IN ('text', 'html', 'image_url', 'json')),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  updated_by      uuid        REFERENCES public.profiles(id) ON DELETE SET NULL,
  CONSTRAINT site_content_section_key_unique UNIQUE (section, key)
);
COMMENT ON TABLE public.site_content IS
  'CMS key/value store. Edited by admins. Pages fall back to JSON messages when empty.';
