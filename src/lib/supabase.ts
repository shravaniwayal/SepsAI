import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  full_name: string;
  created_at: string;
  updated_at: string;
}

export interface Prediction {
  id: string;
  user_id: string;
  heart_rate: number;
  respiratory_rate: number;
  temperature: number;
  mean_arterial_pressure: number;
  oxygen_saturation: number;
  white_blood_cell_count: number;
  lactate_level: number;
  age: number;
  sex: string;
  risk_level: string;
  risk_score: number; // ✅ added field
  created_at: string;
}

