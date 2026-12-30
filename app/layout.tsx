// Root layout: the navbar and footer appear on every page.
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "BloodFinder",
  description: "Find blood donors near you",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-rose-100 bg-white/80">
          <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
            <Link href="/" className="text-xl font-extrabold text-brand">BloodFinder</Link>
            <div className="flex items-center gap-4 text-sm font-semibold">
              <Link href="/login" className="hover:text-brand">Log in</Link>
              <Link href="/register" className="rounded-full bg-brand px-4 py-2 text-white hover:bg-brand-dark">
                Donate
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-rose-100 py-6 text-center text-sm text-stone-500">
          BloodFinder student project
        </footer>
      </body>
    </html>
  );
}