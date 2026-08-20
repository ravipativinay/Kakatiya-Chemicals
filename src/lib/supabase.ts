import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { createMockSupabase } from "./mockSupabase";

let supabase: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    // Return an in-memory mock client so server pages can render without a real DB.
    return createMockSupabase() as any;
  }

  if (!supabase) {
    supabase = createClient(url, key);
  }

  return supabase;
}

export function getSupabaseServiceRole(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function createSignedUrlForKey(key: string, expiresSeconds = 3600): Promise<string | null> {
  if (!key) return null;
  const client = getSupabaseServiceRole();
  if (!client) {
    // Service role not configured — return a placeholder image URL for demo purposes
    return `https://via.placeholder.com/600x120?text=${encodeURIComponent(key)}`;
  }
  try {
    const { data, error } = await client.storage.from("inquiries").createSignedUrl(key, expiresSeconds);
    if (error) return null;
    return data?.signedUrl ?? null;
  } catch (e) {
    return null;
  }
}
