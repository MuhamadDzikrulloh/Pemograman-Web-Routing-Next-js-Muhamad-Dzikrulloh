import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Muhamad Dzikrulloh | Web Routing Landing Page",
  description: "Landing page Next.js dengan routing 4 halaman, modal interaktif, dan tampilan modern untuk profil Muhamad Dzikrulloh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <div className="page-shell">
          <header className="topbar">
            <Link href="/" className="brand">
              MDZ
            </Link>
            <SiteNav />
          </header>
          <main>{children}</main>
          <footer className="footer">
            <p>
              © 2026 Muhamad Dzikrulloh • Built with Next.js for routing and interaction practice.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}