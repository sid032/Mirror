import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mirror — Know yourself. Then invest.",
  description:
    "Discover your Financial Personality Type, get a personalized portfolio recommendation, and backtest it against history. Education, not advice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md">
          <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="font-semibold text-lg tracking-tight">Mirror</span>
            </a>
            <div className="flex items-center gap-6 text-sm">
              <a href="/quiz" className="text-gray-400 hover:text-white transition-colors">
                Take the Quiz
              </a>
              <a href="/types" className="text-gray-400 hover:text-white transition-colors">
                16 Types
              </a>
              <a href="/methodology" className="text-gray-400 hover:text-white transition-colors">
                Methodology
              </a>
            </div>
          </div>
        </nav>
        <main className="pt-14">{children}</main>
        <footer className="border-t border-[var(--border)] mt-20">
          <div className="mx-auto max-w-6xl px-4 py-8">
            <p className="text-xs text-gray-500 max-w-2xl">
              Mirror is an educational tool, not a registered investment adviser. It does not manage
              money, execute trades, or provide individualized investment advice. Portfolio
              suggestions are illustrative and generic. Past performance (including backtested
              results) does not guarantee future results. Backtested performance does not represent
              actual investment results and has inherent limitations. Consult a licensed financial
              advisor for individualized advice.
            </p>
            <p className="text-xs text-gray-600 mt-4">
              &copy; {new Date().getFullYear()} Mirror. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
