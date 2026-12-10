// Server-only Supabase clients. Never import this file from client code.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function readEnv(name: "ORBIT_SB_URL" | "ORBIT_SB_ANON" | "ORBIT_SB_SERVICE"): string {
  const value = process.env[name];
  if (value === undefined || value === "") {
    // Name only, never the value.
    throw new Error(`Server configuration missing: ${name}`);
  }
  return value;
}

const options = {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
} as const;

let authClient: SupabaseClient | undefined;
let adminClient: SupabaseClient | undefined;

/** Anon-key client, used only to verify user sessions (auth.getUser). */
export function getSupabaseAuth(): SupabaseClient {
  authClient ??= createClient(readEnv("ORBIT_SB_URL"), readEnv("ORBIT_SB_ANON"), options);
  return authClient;
}

/** Service-role client for all data operations. Always filter by the session user id. */
export function getSupabaseAdmin(): SupabaseClient {
  adminClient ??= createClient(readEnv("ORBIT_SB_URL"), readEnv("ORBIT_SB_SERVICE"), options);
  return adminClient;
}
