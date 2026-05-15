import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Invoice Exception Radar — Accelerate Month-End Close',
  description: 'Invoice Exception Radar enables fractional finance teams to quickly ingest invoice data, identify critical exceptions, and generate client-ready reports to accelerate month-end close and demonstrate value.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-50 antialiased`}>
        <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-zinc-100 text-xs px-4 py-2 flex justify-between items-center">
          <span className="flex items-center gap-2">
            <span className="text-amber-300">⚡</span>
            Demo Mode — Invoice Exception Radar · Built with NEXUS OS
          </span>
          <Link href="/dashboard" className="text-white hover:text-zinc-300 transition-colors duration-200">
            Open Dashboard →
          </Link>
        </div>
        <div className="pt-9">
          {children}
        </div>
      </body>
    </html>
  );
}