import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Öffentlicher Supabase-Client (nur Lesen, abgesichert über Row Level Security).
 * Ist Supabase noch nicht eingerichtet, ist der Wert `null` – die Seiten zeigen dann Beispieldaten.
 */
export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey, { auth: { persistSession: false } }) : null;
