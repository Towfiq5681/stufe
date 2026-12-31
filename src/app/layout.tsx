import { spring } from "motion";
import { springBouncy, springPop } from "@/lib/motion";

// Sample the same physics at build time for native controls and list rows.
const timings = {
  "--bounce": spring({ ...springBouncy, keyframes: [0, 1] }).toString(),
  "--pop": spring({ ...springPop, keyframes: [0, 1] }).toString(),
} as React.CSSProperties;

import OfflineSupport from "@/components/OfflineSupport";
import { themeInit } from "@/lib/theme";
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "./focus.css";
import "./glass.css";
import AppShell from "@/components/AppShell";
export const viewport: Viewport = {
  viewportFit: "cover",
};

export const metadata: Metadata = {
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Stufe",
  },
  title: "Stufe · German study planner",
  description:
    "Build a daily German study habit from beginner to B2 in 300 days.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body style={timings}>
        <OfflineSupport>
          <AppShell>{children}</AppShell>
        </OfflineSupport>
      </body>
    </html>
  );
}
