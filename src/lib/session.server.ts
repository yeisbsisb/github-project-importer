import { getRequestHeader } from "@tanstack/react-start/server";
import { getSupabaseAuth } from "@/integrations/supabase/client.server";

/** Generic error: no provider details reach the caller. */
export class PublicError extends Error {}

/**
 * Verifies the session first; the user id comes from the session, never from input.
 * @returns The signed-in user id.
 */
export async function requireUserId(): Promise<string> {
  const header = getRequestHeader("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (token === "") {
    throw new PublicError("Unauthorized");
  }
  const { data, error } = await getSupabaseAuth().auth.getUser(token);
  if (error !== null) {
    throw new PublicError("Unauthorized");
  }
  return data.user.id;
}
