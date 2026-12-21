// Public Supabase client configuration.
// Safe to publish ONLY the Project URL and anon/publishable key.
// Never put service_role or secret keys in this file.
export const SUPABASE_URL = "";
export const SUPABASE_ANON_KEY = "";
// Keep public registration disabled until approved legal terms and server-verified consent capture exist.
export const ALLOW_PUBLIC_SIGNUP = false;

function isPublicKey(key) {
  if (key.startsWith("sb_publishable_")) return true;
  const parts = key.split(".");
  if (parts.length !== 3) return false;
  try {
    const encoded = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(encoded.padEnd(Math.ceil(encoded.length / 4) * 4, "=")));
    return payload.role === "anon";
  } catch {
    return false;
  }
}

export const isSupabaseConfigured = () =>
  /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SUPABASE_URL) &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.startsWith("sb_secret_") &&
  isPublicKey(SUPABASE_ANON_KEY);
