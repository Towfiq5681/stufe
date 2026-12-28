"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

async function confirm() {
  const query = new URLSearchParams(window.location.search);
  const code = query.get("code");
  if (
    !supabase ||
    query.has("error") ||
    new URLSearchParams(window.location.hash.slice(1)).has("error")
  )
    return false;
  const { data, error } = code
    ? await supabase.auth.exchangeCodeForSession(code)
    : await supabase.auth.getSession();
  return !error && !!data.session;
}
export default function Callback() {
  const [failed, setFailed] = useState(false);
  const pending = useRef<Promise<boolean> | null>(null);
  useEffect(() => {
    let active = true;
    pending.current ??= confirm().catch(() => false);
    pending.current.then((ok) => {
      if (!active) return;
      if (ok) window.location.replace("/");
      else setFailed(true);
    });
    return () => {
      active = false;
    };
  }, []);
  return (
    <section className="panel account-page" role="status">
      {failed ? (
        <>
          <h2>Sign-in link unavailable</h2>
          <p>Open the latest link in the browser you used to sign up.</p>
          <Link
            className="inline-block mt-4 font-semibold text-accent underline"
            href="/login"
          >
            Try signing in again
          </Link>
        </>
      ) : (
        "Signing you in…"
      )}
    </section>
  );
}
