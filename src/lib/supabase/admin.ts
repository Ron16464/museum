import { createClient } from '@supabase/supabase-js';

/**
 * Creates a Supabase client with the service role key for administrative tasks.
 * Lazy-initialized to prevent build-time errors when environment variables are missing.
 */
export function getSupabaseAdmin() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !key) {
        // During build-time, we might not have these variables.
        // Returning a dummy or throwing a more descriptive error is better than a crash.
        throw new Error("Missing Supabase Admin credentials (URL or Service Role Key)");
    }

    return createClient(url, key);
}
