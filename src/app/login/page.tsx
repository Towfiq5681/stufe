"use client";
import TouchButton from "@/components/TouchButton";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CloudOff, RefreshCw, LogOut } from "lucide-react";
import { supabase, isCloudConfigured } from "@/lib/supabase";
import { useProgress } from "@/lib/use-progress";
import { syncLabels } from "@/lib/cloud-sync";

export default function Login() {
  const { state, userEmail, syncState, syncNow, unsaved } = useProgress();
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await action();
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not reach Supabase. Try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="account-page">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-accent font-semibold mb-5"
      >
        <ArrowLeft size={16} />
        Back to Today
      </Link>
      <section className="panel">
        <h1>{userEmail ? "Your account" : "Study account"}</h1>
        {!isCloudConfigured ? (
          <>
            <div className="local-note">
              <CloudOff size={22} />
              <h2>Local storage is active</h2>
            </div>
            <p>
              Your progress stays in this browser. Cloud sync needs the Supabase
              URL and public key environment variables.
            </p>
            <Link href="/" className="save block text-center mt-6">
              Continue studying
            </Link>
          </>
        ) : !state ? (
          <p role="status">Checking session…</p>
        ) : userEmail ? (
          <>
            <p className="truncate" title={userEmail}>{userEmail}</p>
            <div className="local-note" role="status">
              <span className="sync-dot" data-sync={syncState} />
              {syncLabels[syncState]}
            </div>
            {syncState === "error" && (
              <p>Check your connection and try syncing again.</p>
            )}
            {unsaved && <p role="alert">Local storage is unavailable.</p>}
            <div className="flex flex-wrap gap-3 mt-6">
              <TouchButton
                className="save"
                disabled={busy || syncState === "syncing"}
                onClick={syncNow}
              >
                <RefreshCw size={16} />
                Sync now
              </TouchButton>
              <TouchButton
                className="reset"
                disabled={busy}
                onClick={() =>
                  run(async () => {
                    if (!supabase) return;
                    if (syncState === "syncing") await syncNow();
                    const result = await supabase.auth.signOut({
                      scope: "local",
                    });
                    if (result.error) throw result.error;
                    setCreating(false);
                    setMessage("Signed out on this device.");
                  })
                }
              >
                <LogOut size={16} />
                Sign out
              </TouchButton>
            </div>
          </>
        ) : (
          <>
            <p>Sync your study progress across devices.</p>
            <div className="filters" role="group" aria-label="Account action">
              {["Sign in", "Create account"].map((title, i) => (
                <button
                  key={title}
                  disabled={busy}
                  aria-pressed={creating === Boolean(i)}
                  onClick={() => {
                    setCreating(Boolean(i));
                    setError("");
                    setMessage("");
                  }}
                >
                  {title}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const credentials = {
                  email: String(data.get("email")).trim(),
                  password: String(data.get("password")),
                };
                void run(async () => {
                  if (!supabase) return;
                  const { data, error } = creating
                    ? await supabase.auth.signUp({
                        ...credentials,
                        options: {
                          emailRedirectTo:
                            window.location.origin + "/auth/callback",
                        },
                      })
                    : await supabase.auth.signInWithPassword(credentials);
                  if (error) throw error;
                  if (!data.session)
                    setMessage(
                      "Check your email to confirm your account, then sign in.",
                    );
                });
              }}
            >
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  name="password"
                  autoComplete={creating ? "new-password" : "current-password"}
                  minLength={8}
                  required
                />
              </label>
              <small>At least 8 characters</small>
              <TouchButton disabled={busy} className="save w-full mt-5">
                {busy
                  ? "Please wait…"
                  : creating
                    ? "Create account"
                    : "Sign in"}
              </TouchButton>
            </form>
          </>
        )}
        {error && <p role="alert">{error}</p>}
        {message && <p role="status">{message}</p>}
      </section>
    </div>
  );
}
