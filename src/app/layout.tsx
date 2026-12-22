import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "ReLoop — Buy & Sell Second-Hand Things",
    template: "%s · ReLoop",
  },
  description:
    "ReLoop is a friendly marketplace for pre-loved electronics, furniture, fashion, books, sports gear and more. Give things a second life.",
};

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-emerald-700">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-600 text-sm text-white">
            ↻
          </span>
          ReLoop
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link href="/" className="hidden text-sm font-medium text-slate-600 hover:text-emerald-700 sm:block">
            Browse
          </Link>
          <Link href="/how-it-works" className="hidden text-sm font-medium text-slate-600 hover:text-emerald-700 sm:block">
            How it works
          </Link>
          <Link href="/sell" className="btn-primary !px-4 !py-2">
            Sell an item
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="container-page flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">ReLoop</p>
          <p className="text-sm text-slate-500">Second-hand, first-choice. Give things a second life.</p>
        </div>
        <div className="flex gap-4 text-sm text-slate-500">
          <Link href="/" className="hover:text-emerald-700">Browse</Link>
          <Link href="/sell" className="hover:text-emerald-700">Sell</Link>
          <Link href="/how-it-works" className="hover:text-emerald-700">Safety tips</Link>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
