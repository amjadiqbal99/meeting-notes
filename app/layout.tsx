import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meeting Automation Demo",
  description: "Minimal AI meeting automation dashboard demo in Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="text-ink antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
