/*
# Create Trading & Digital Marketing Courses Table

1. New Tables
- `trading_courses`
  - `id` (uuid, primary key)
  - `category` (text) — 'crypto' | 'forex' | 'binary' | 'digital-marketing' | 'guest-posting' | 'google-ads' | 'meta-ads' | 'ebay'
  - `title` (text, not null) — course title in Urdu
  - `title_en` (text) — English title for reference
  - `description` (text) — detailed course description in Urdu
  - `lessons` (jsonb) — array of {title, content} lesson objects
  - `difficulty` (text) — 'beginner' | 'intermediate' | 'advanced'
  - `duration` (text) — e.g. "2 ghante"
  - `instructor` (text) — instructor name
  - `is_featured` (boolean, default false)
  - `sort_order` (integer, default 0)
  - `created_at` (timestamptz, default now())
  - `updated_at` (timestamptz, default now())
2. Security
- Enable RLS on `trading_courses`.
- Grant SELECT to `anon` + `authenticated` (publicly readable, no login needed).
- No INSERT/UPDATE/DELETE from frontend — courses are managed via Supabase dashboard or service role.
- Add index on `category` for fast filtering.
*/

CREATE TABLE IF NOT EXISTS trading_courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  title text NOT NULL,
  title_en text DEFAULT '',
  description text DEFAULT '',
  lessons jsonb DEFAULT '[]'::jsonb,
  difficulty text DEFAULT 'beginner',
  duration text DEFAULT '',
  instructor text DEFAULT '',
  is_featured boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_trading_courses_category ON trading_courses(category);

ALTER TABLE trading_courses ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON trading_courses TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_courses" ON trading_courses;
CREATE POLICY "anon_select_courses"
  ON trading_courses FOR SELECT
  TO anon, authenticated USING (true);
