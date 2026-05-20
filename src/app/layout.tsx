import type { Metadata, Viewport } from "next";

import { AuthProvider } from "@/features/auth/hooks/use-auth";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Personal Shared Budget",
    template: "%s | Personal Shared Budget",
  },
  description:
    "A calm mobile-first expense tracker for personal and shared household spending.",
  applicationName: "Personal Shared Budget",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Shared Budget",
  },
  formatDetection: {
    telephone: false,
  },
  manifest: "/manifest.webmanifest",
  metadataBase: new URL("https://personal-shared-budget.app"),
  openGraph: {
    description:
      "A calm mobile-first expense tracker for personal and shared household spending.",
    siteName: "Personal Shared Budget",
    title: "Personal Shared Budget",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#10B981",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
