import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Log Analiz",
  description: "Log dosyası analiz uygulaması",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-slate-50 antialiased">
        <Providers>
          <nav className="bg-white border-b border-slate-200">
            <div className="max-w-6xl mx-auto px-4 py-4 flex gap-8">
              <Link
                href="/upload"
                className="text-slate-600 hover:text-slate-900 font-medium transition-colors"
              >
                Log Yükle
              </Link>
              <Link
                href="/statistics"
                className="text-slate-600 hover:text-slate-900 font-medium transition-colors"
              >
                İstatistikler
              </Link>
            </div>
          </nav>
          <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
