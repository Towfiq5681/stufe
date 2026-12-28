import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
export const isCloudConfigured = !!(
  url &&
  URL.canParse(url) &&
  /^https?:\/\//.test(url) &&
  key &&
  !key.startsWith("PASTE_") &&
  !key.startsWith("sb_secret_")
);
export const supabase =
  typeof window !== "undefined" && isCloudConfigured && url && key
    ? createClient(url, key, {
        // The callback page exchanges PKCE codes exactly once. Keep older hash links working.
        auth: {
          flowType: window.location.hash.includes("access_token=")
            ? "implicit"
            : "pkce",
          detectSessionInUrl: !new URLSearchParams(window.location.search).has(
            "code",
          ),
        },
      })
    : null;
