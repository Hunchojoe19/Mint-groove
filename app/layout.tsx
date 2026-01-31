import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mint & Groove",
  description: "Next.js port of Vite + Shadcn UI project",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
