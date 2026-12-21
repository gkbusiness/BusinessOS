// Public Supabase client configuration.
// Safe to publish ONLY the Project URL and anon/publishable key.
// Never put service_role or secret keys in this file.
export const SUPABASE_URL = "";
export const SUPABASE_ANON_KEY = "";

export const isSupabaseConfigured = () =>
  /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SUPABASE_URL) &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes("YOUR_");
