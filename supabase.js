
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Normal Supabase client
export const supabase = () => {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase URL or Anon Key is missing.");
  }

  return createClient(supabaseUrl, supabaseAnonKey);
};

// Admin Supabase client
export const adminSupabase = () => {
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Supabase URL or Service Role Key is missing. Check .env.local"
    );
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
};
