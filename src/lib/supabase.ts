import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(url, anonKey);

export type IsoReview = {
  id: string;
  iso_name: string;
  reviewer_name: string;
  rating: number;
  performance: number;
  stability: number;
  comment: string | null;
  pc_spec: string | null;
  created_at: string;
};
