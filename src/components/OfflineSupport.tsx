"use client";
import NextLink from "next/link";
import {
  createContext,
  useContext,
  type ReactNode,
  type ComponentProps,
  useEffect,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import { WifiOff } from "lucide-react";
import { useProgress } from "@/lib/use-progress";

function subscribe(change: () => void) {
  window.addEventListener("offline", change);
  window.addEventListener("online", change);
  return () => {
    window.removeEventListener("offline", change);
    window.removeEventListener("online", change);
  };
}
function online(): boolean | null {
  return navigator.onLine;
}
const Network = createContext<boolean | null>(null);
function initial(): boolean | null {
  return null;
}

export default function OfflineSupport({ children }: { children: ReactNode }) {
  const path = usePathname();
  useEffect(
    () => () => {
      window.speechSynthesis?.cancel();
    },
    [path],
  );
  const connected = useSyncExternalStore(subscribe, online, initial);

  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator)
      void navigator.serviceWorker.register("/sw.js").catch(() => {
        /* Private browsing can disable workers. */
      });
  }, []);
  useEffect(() => {
    if (
      !connected ||
      !path.startsWith("/learn/") ||
      !("serviceWorker" in navigator) ||
      process.env.NODE_ENV !== "production"
    )
      return;
    void navigator.serviceWorker.ready
      .then((reg) => reg.active?.postMessage({ lesson: path }))
      .catch(() => {});
  }, [path, connected]);
  return <Network.Provider value={connected}>{children}</Network.Provider>;
}

// Offline document navigations can use the shell cache. Next prefetches and
// client transitions require separate Flight responses that we never store.
export function StudyLink(props: ComponentProps<"a"> & { href: string }) {
  const online = useContext(Network);
  if (online === false) return <a {...props} />;
  return <NextLink {...props} prefetch={online === null ? false : undefined} />;
}

export function useOnline() {
  return useContext(Network) !== false;
}
export function OfflineStatus() {
  const connected = useContext(Network);
  const { unsaved } = useProgress();
  return connected !== false ? null : (
    <div role="status" className="offline-status">
      <WifiOff size={15} aria-hidden />
      <span>
        Offline
        <span className="max-md:sr-only">
          {" "}
          · {unsaved ? "Storage unavailable" : "Progress saved locally"}
        </span>
      </span>
    </div>
  );
}
