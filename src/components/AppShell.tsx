"use client";
import { OfflineStatus } from "./OfflineSupport";
import AppleToggleBar, { GlassLens } from "./AppleToggleBar";
import { LazyMotion, domMax, MotionConfig } from "motion/react";
import ThemeToggle from "./ThemeToggle";
import StufeMark from "./StufeMark";
import FloatingVoiceShortcut from "./FloatingVoiceShortcut";
import { VoiceSession } from "./VoiceSession";
import { useEffect } from "react";
import { startProgress, useProgress } from "@/lib/use-progress";
import { syncLabels } from "@/lib/cloud-sync";
import { CircleUserRound } from "lucide-react";
import { StudyLink as Link } from "./OfflineSupport";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  BookOpen,
  Map,
  Layers,
  PenLine,
  ArrowLeft,
  LockKeyhole,
} from "lucide-react";
const routes = [
  ["/", "Today", CalendarDays],
  ["/learn", "Learn", BookOpen],
  ["/roadmap", "Roadmap", Map],
  ["/review", "Review", Layers],
  ["/practice", "Practice", PenLine],
] as const;
export default function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  useEffect(startProgress, []);
  const { userEmail, syncState, notice, dismissNotice } = useProgress();
  const showVoice = path !== "/login" && path !== "/auth/callback";
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        <VoiceSession
          signedIn={!!userEmail && showVoice}
          // A one-time callback must stay mounted through the sign-in event.
          key={path === "/auth/callback" ? "callback" : userEmail ?? "guest"}
        >
          <aside className="md:w-[240px] md:fixed md:inset-y-0 md:flex md:flex-col md:border-r">
            <div className="brand-row">
              <Link href="/" className="brand flex items-center gap-3">
                <StufeMark />
                Stufe
              </Link>
              <ThemeToggle />
            </div>
            <AppleToggleBar
              dock
              className="fixed bottom-0 inset-x-0 flex md:static md:flex-col"
              label="Study"
            >
              {routes.map(([href, title, Icon]) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={
                    path === href || path.startsWith(href + "/")
                      ? "page"
                      : undefined
                  }
                  className="flex flex-1 md:flex-none items-center flex-col md:flex-row"
                >
                  {(path === href || path.startsWith(href + "/")) && (
                    <GlassLens />
                  )}
                  <span className="glass-content">
                    <Icon size={21} />
                    {title}
                  </span>
                </Link>
              ))}
            </AppleToggleBar>
            <Link
              className="account-link"
              aria-label={
                userEmail
                  ? `Account · ${userEmail} · ${syncState}`
                  : "Profile & account"
              }
              href="/profile"
              aria-current={path === "/profile" ? "page" : undefined}
            >
              <CircleUserRound size={21} />
              <div className="min-w-0">
                {userEmail ? (
                  <>
                    <div className="truncate" title={userEmail}>
                      {userEmail}
                    </div>
                    <div className="flex items-center gap-2 text-xs mt-1">
                      <span className="sync-dot" data-sync={syncState} />
                      {syncLabels[syncState]}
                    </div>
                  </>
                ) : (
                  "Profile & account"
                )}
              </div>
            </Link>
            <OfflineStatus />
          </aside>
          <main className="md:ml-[240px]">
            <div className="workspace mx-auto">
              {notice && (
                <div className="sync-notice" role="status">
                  {notice}
                  <button className="font-semibold" onClick={dismissNotice}>
                    Dismiss
                  </button>
                </div>
              )}
              {children}
            </div>
          </main>
          {showVoice && <FloatingVoiceShortcut />}
        </VoiceSession>
      </LazyMotion>
    </MotionConfig>
  );
}
export function Placeholder({
  title,
  phase,
  description,
}: {
  title: string;
  phase: number;
  description: string;
}) {
  return (
    <section className="panel p-8">
      <LockKeyhole className="text-accent mb-5" />
      <h1>{title}</h1>
      <p className="my-5 text-secondary">
        {description} unlocks in Phase {phase}.
      </p>
      <Link
        className="inline-flex items-center gap-2 text-accent font-bold"
        href="/"
      >
        <ArrowLeft size={18} />
        Back to Today
      </Link>
    </section>
  );
}
