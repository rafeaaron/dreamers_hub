import { createClient } from "@supabase/supabase-js";

// The site is a static export, so this client runs in the browser. The publishable
// key is public by design: access control must come from Row Level Security.
// Keep the full `process.env.NEXT_PUBLIC_*` names so Next.js can inline them.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. See .env.example.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);
