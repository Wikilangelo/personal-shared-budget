import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Personal Shared Budget",
  description:
    "A calm mobile-first expense tracker for personal and shared household spending.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
