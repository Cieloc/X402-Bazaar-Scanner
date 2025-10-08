import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface X402Service {
  id: string;
  resource_url: string;
  name: string;
  description: string;
  category: string;
  accepted_assets: any[];
  max_payment_amount: string;
  payment_timeout: number;
  network: string;
  supported_methods: string[];
  input_schema: any;
  output_schema: any;
  metadata: any;
  last_synced_at: string;
  created_at: string;
  updated_at: string;
}
