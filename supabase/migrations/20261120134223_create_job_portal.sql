/*
# Create Student Job Portal Table

1. New Tables
- `job_posts`
  - `id` (uuid, primary key)
  - `title` (text, not null) — job title
  - `company` (text) — company name
  - `location` (text) — city/country
  - `description` (text) — job details
  - `requirements` (text) — eligibility/requirements
  - `salary` (text) — salary range
  - `job_type` (text) — 'full-time' | 'part-time' | 'internship' | 'contract' | 'government'
  - `category` (text) — 'it' | 'government' | 'bank' | 'engineering' | 'teaching' | 'medical' | 'business' | 'other'
  - `apply_url` (text) — link to online application
  - `newspaper` (text) — source newspaper name
  - `deadline` (date) — application deadline
  - `contact_email` (text) — contact email for the job
  - `is_active` (boolean, default true)
  - `posted_date` (date, not null) — date the job appeared in newspaper
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `job_posts`.
- Grant SELECT to `anon` + `authenticated` (publicly readable).
- No INSERT/UPDATE/DELETE from frontend — managed via Supabase dashboard.
- Add index on `posted_date` and `category`.
*/

CREATE TABLE IF NOT EXISTS job_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  company text DEFAULT '',
  location text DEFAULT '',
  description text DEFAULT '',
  requirements text DEFAULT '',
  salary text DEFAULT '',
  job_type text DEFAULT 'full-time',
  category text DEFAULT 'other',
  apply_url text DEFAULT '',
  newspaper text DEFAULT '',
  deadline date,
  contact_email text DEFAULT '',
  is_active boolean DEFAULT true,
  posted_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_job_posts_posted_date ON job_posts(posted_date DESC);
CREATE INDEX IF NOT EXISTS idx_job_posts_category ON job_posts(category);

ALTER TABLE job_posts ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON job_posts TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_jobs" ON job_posts;
CREATE POLICY "anon_select_jobs"
  ON job_posts FOR SELECT
  TO anon, authenticated USING (true);
