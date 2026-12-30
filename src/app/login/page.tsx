"use client";
import "./login.css";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  LoaderCircle,
  CircleAlert,
  CheckCircle2,
} from "lucide-react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { gentleSpring } from "@/lib/motion";
import { supabase, isCloudConfigured } from "@/lib/supabase";
import { useProgress } from "@/lib/use-progress";
import StufeOwl from "@/components/StufeOwl";
import StufeMark from "@/components/StufeMark";
import TouchButton from "@/components/TouchButton";
import { Switch } from "@/components/SegmentedControl";
import { StudyLink as Link, useOnline } from "@/components/OfflineSupport";

function Berlin() {
  return (
    <svg className="berlin" viewBox="0 0 420 235" aria-hidden="true">
      <circle cx="308" cy="104" r="51" fill="#E77852" />
      <path
        d="M31 96h79m-55-9h35m236-33h56m-42-9h23"
        stroke="currentColor"
        opacity=".3"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        opacity=".18"
        fill="currentColor"
        d="M0 166v-48h32v-12h14v39h27v-16h27v-9h37v33h20v-8h35v-28h26v25h37v-9h51v16h41v-29h29v18h28v-26h16v123H0Z"
      />
      <g fill="currentColor" opacity=".65">
        <path d="M97 183l5-105h4l6 105zm5-124V24h4v35z" />
        <circle cx="104" cy="68" r="13" />
        <path d="M0 235v-85h17v-8l17-12 16 12v18h29v-12h13v25h39v-22h23v-10h23v29h26v65zm166-50h237v50H166Z" />
        <path d="M369 186v-35h-6v-8h7q0-21 14-24v-12h3v12q14 4 14 24h9v8h-7v33h17v51h-52z" />
      </g>
      <g fill="currentColor">
        <path d="M202 139h156v8H202zm7 10h142v7H209zm-4-13 75-14 75 14zm61-13v-9l7 4 7-11 7 11 7-4v9z" />
        {[213, 237, 261, 289, 313, 337].map((x) => (
          <path
            key={x}
            transform={"translate(" + x + " 156)"}
            d="M-2 0h14v5h-2v31H0v-31h-2Z"
          />
        ))}
        <path d="M0 187h420v48H0z" />
      </g>
      <path
        d="M0 204h273m26 0h121M102 217h270"
        stroke="var(--sky)"
        opacity=".22"
        strokeWidth="2"
      />
    </svg>
  );
}
export default function Login() {
  return (
    <Suspense>
      <Auth />
    </Suspense>
  );
}
function Auth() {
  const { state, userEmail } = useProgress(),
    online = useOnline();
  const recovery = useSearchParams().get("recovery") === "1";
  const [mode, change] = useState<
    "Sign in" | "Create account" | "Reset password"
  >("Sign in");
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState("");
  const [visible, show] = useState(false),
    [busy, setBusy] = useState(false);
  const [focus, setFocus] = useState(""),
    [error, fail] = useState(""),
    [note, say] = useState("");
  const [touched, touch] = useState<string[]>([]);
  const reduce = useReducedMotion();
  const success = !!userEmail && !recovery,
    reset = mode === "Reset password",
    create = mode === "Create account";
  const title = recovery
    ? "New password"
    : reset
      ? "Reset password"
      : create
        ? "Create account"
        : "Welcome back";
  const emailProblem =
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && !recovery;
  const passwordProblem = password.length < 8 && (!reset || recovery);
  const invalidEmail = emailProblem && touched.includes("email"),
    invalidPassword = passwordProblem && touched.includes("password");
  useEffect(() => {
    if (success) {
      const id = setTimeout(
        () => window.location.replace("/profile"),
        reduce ? 0 : 850,
      );
      return () => clearTimeout(id);
    }
  }, [success, reduce]);
  function switchMode(value: typeof mode) {
    change(value);
    touch([]);
    show(false);
    fail("");
    say("");
    setPassword("");
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase || busy) return;
    fail("");
    say("");
    touch(["email", "password"]);
    if (emailProblem || passwordProblem) {
      e.currentTarget
        .querySelector<HTMLInputElement>(
          emailProblem ? 'input[type="email"]' : 'input[name="password"]',
        )
        ?.focus();
      return;
    }
    setBusy(true);
    const credentials = { email: email.trim(), password },
      callback = location.origin + "/auth/callback";
    try {
      if (recovery) {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        window.location.replace("/profile");
        return;
      }
      if (reset) {
        const { error } = await supabase.auth.resetPasswordForEmail(
          credentials.email,
          { redirectTo: callback },
        );
        if (error) throw error;
        say(
          "If that email has an account, a reset link is on its way. Open it in this browser.",
        );
        return;
      }
      const { error, data } = create
        ? await supabase.auth.signUp({
            ...credentials,
            options: { emailRedirectTo: callback },
          })
        : await supabase.auth.signInWithPassword(credentials);
      if (error) throw error;
      if (!data.session)
        say("Check your email and open the confirmation link in this browser.");
    } catch (e) {
      const code = e && typeof e === "object" && "code" in e ? e.code : "";
      fail(
        code === "invalid_credentials"
          ? "Check your email and password and try again."
          : code === "email_not_confirmed"
            ? "Open your confirmation email before signing in."
            : code === "weak_password" || code === "same_password"
              ? "Please choose a stronger, different password."
              : code === "over_email_send_rate_limit"
                ? "Please wait a minute before requesting another email."
                : "We couldn’t complete that request. Check your connection and try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  const mood = success
    ? "celebrate"
    : error || invalidEmail || invalidPassword
      ? "alert"
      : busy || focus === "password"
        ? "thinking"
        : focus === "email"
          ? "listening"
          : "idle";
  return (
    <div className="access-page">
      <div className="access-card">
        <div className="access-art">
          <div className="access-logo">
            <StufeMark size={40} prefix="auth" />
            Stufe
          </div>
          <div className="access-copy">
            <p lang="de">
              Dein Deutsch.
              <br />
              Überall.
            </p>
            <span>
              Keep your German lessons, vocabulary and progress in sync across
              devices.
            </span>
          </div>
          <Berlin />
          <div className="access-owl">
            <StufeOwl mood={mood} />
          </div>
        </div>
        <div className="access-body">
          {success ? (
            <div role="status">
              <h1>Signed in</h1>
              <p>Opening your profile…</p>
            </div>
          ) : !isCloudConfigured ? (
            <>
              <h1>Local mode</h1>
              <p>
                Study on this device. Cloud sync needs a Supabase URL and public
                key.
              </p>
            </>
          ) : recovery && state && !userEmail ? (
            <>
              <h1>Link expired</h1>
              <Link href="/login">Request another link</Link>
            </>
          ) : (
            <>
              <h1>{title}</h1>
              {!reset && !recovery && (
                <Switch
                  label="Account action"
                  items={["Sign in", "Create account"] as const}
                  value={mode}
                  change={switchMode}
                  disabled={busy}
                />
              )}
              {reset && (
                <p>Enter your account email to receive a reset link.</p>
              )}
              <form
                noValidate
                onSubmit={submit}
                onBlur={(e) => {
                  setFocus("");
                  const key = e.target.name;
                  if (key)
                    touch((prev) =>
                      prev.includes(key) ? prev : [...prev, key],
                    );
                }}
              >
                {!recovery && (
                  <>
                    <label htmlFor="auth-email">Email</label>
                    <div className="access-field">
                      <Mail size={18} />
                      <input
                        id="auth-email"
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          fail("");
                          say("");
                        }}
                        onFocus={() => setFocus("email")}
                        aria-invalid={invalidEmail}
                        aria-describedby="email-note"
                      />
                    </div>
                    <small id="email-note" aria-live="polite">
                      {invalidEmail ? "Enter a valid email address." : ""}
                    </small>
                  </>
                )}
                <m.div
                  initial={false}
                  animate={{
                    height: reset ? 0 : "auto",
                    opacity: reset ? 0 : 1,
                  }}
                  transition={reduce ? { duration: 0 } : gentleSpring}
                  inert={reset}
                  className="password-area"
                >
                  <div className="password-label">
                    <label htmlFor="auth-password">
                      {recovery ? "New password" : "Password"}
                    </label>
                    {!create && !recovery && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => switchMode("Reset password")}
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="access-field">
                    <LockKeyhole size={18} />
                    <input
                      id="auth-password"
                      name="password"
                      autoComplete={
                        create || recovery ? "new-password" : "current-password"
                      }
                      type={visible ? "text" : "password"}
                      placeholder="At least 8 characters"
                      minLength={8}
                      required
                      disabled={reset}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        fail("");
                      }}
                      onFocus={() => setFocus("password")}
                      aria-invalid={invalidPassword}
                      aria-describedby="password-note"
                    />
                    <button
                      type="button"
                      aria-label={visible ? "Hide password" : "Show password"}
                      onClick={() => show(!visible)}
                    >
                      {visible ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                  <small id="password-note" aria-live="polite">
                    {invalidPassword ? "Use at least 8 characters." : ""}
                  </small>
                </m.div>
                <m.div
                  initial={false}
                  animate={{
                    height: create ? "auto" : 0,
                    opacity: create ? 1 : 0,
                  }}
                  transition={reduce ? { duration: 0 } : gentleSpring}
                  className="password-area"
                >
                  {create && <p>We’ll email you a confirmation link.</p>}
                </m.div>
                {(!online || error) && (
                  <div role="alert">
                    <CircleAlert size={18} />
                    {!online
                      ? "You’re offline. Reconnect to use your account."
                      : error}
                  </div>
                )}
                {note && (
                  <div role="status">
                    <CheckCircle2 size={18} />
                    {note}
                  </div>
                )}
                <TouchButton
                  className="save"
                  disabled={busy || !online || !state}
                >
                  {busy && <LoaderCircle className="spin" size={18} />}
                  {busy
                    ? "Please wait…"
                    : recovery
                      ? "Save password"
                      : reset
                        ? "Send reset link"
                        : mode}
                  {!busy && <ArrowRight size={17} />}
                </TouchButton>
                {reset && (
                  <button
                    type="button"
                    disabled={busy}
                    className="reset-back"
                    onClick={() => switchMode("Sign in")}
                  >
                    Back to sign in
                  </button>
                )}
              </form>
            </>
          )}
          {!success && !recovery && (
            <Link href="/" className="local-access">
              Continue without signing in <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
