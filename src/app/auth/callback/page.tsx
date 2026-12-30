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
    return null;
  const { data, error } = code
    ? await supabase.auth.exchangeCodeForSession(code)
    : await supabase.auth.getSession();
  if (error || !data.session) return null;
  return "redirectType" in data && data.redirectType === "recovery"
    ? "/login?recovery=1"
    : "/";
}
export default function Callback() {
  const [failed, setFailed] = useState(false);
  const pending = useRef<Promise<string | null> | null>(null);
  useEffect(() => {
    let active = true;
    pending.current ??= confirm().catch(() => null);
    pending.current.then((destination) => {
      if (!active) return;
      if (destination) window.location.replace(destination);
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
          <p>Open the latest email in the browser that requested it.</p>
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
