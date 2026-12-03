/*
# Create ISO Reviews Table

1. New Tables
- `iso_reviews`
  - `id` (uuid, primary key)
  - `iso_name` (text, not null) — the name of the ISO/OS build being reviewed (e.g. "Phoenix Lite Ultimate")
  - `reviewer_name` (text, not null) — display name the visitor enters
  - `rating` (smallint, not null, 1–5) — star rating
  - `performance` (smallint, 1–5) — performance score
  - `stability` (smallint, 1–5) — stability score
  - `comment` (text) — optional review text
  - `pc_spec` (text) — optional user's PC specs (RAM/CPU)
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `iso_reviews`.
- Grant SELECT to `anon` + `authenticated` so anyone can read reviews.
- Grant INSERT to `anon` + `authenticated` so anyone can submit reviews.
- No UPDATE or DELETE — reviews are immutable once posted.
- Add CHECK constraints to enforce rating ranges (1–5).
- Add index on `iso_name` for fast lookups.
*/

CREATE TABLE IF NOT EXISTS iso_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  iso_name text NOT NULL,
  reviewer_name text NOT NULL CHECK (char_length(reviewer_name) BETWEEN 1 AND 60),
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  performance smallint NOT NULL DEFAULT 5 CHECK (performance BETWEEN 1 AND 5),
  stability smallint NOT NULL DEFAULT 5 CHECK (stability BETWEEN 1 AND 5),
  comment text CHECK (char_length(comment) <= 1000),
  pc_spec text CHECK (char_length(pc_spec) <= 200),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_iso_reviews_iso_name ON iso_reviews(iso_name);

ALTER TABLE iso_reviews ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON iso_reviews TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_reviews" ON iso_reviews;
CREATE POLICY "anon_select_reviews"
  ON iso_reviews FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_reviews" ON iso_reviews;
CREATE POLICY "anon_insert_reviews"
  ON iso_reviews FOR INSERT
  TO anon, authenticated WITH CHECK (true);
