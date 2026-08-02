import type { Metadata } from 'next';
import './globals.css';
import LayoutClient from '@/components/LayoutClient';

export const metadata: Metadata = {
  title: 'Vignesh N - Mechanical Engineering Portfolio',
  description: 'Portfolio of Vignesh N, a fourth-year Mechanical Engineering undergraduate with interests in automotive systems, lean manufacturing, and practical engineering solutions.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" data-theme="dark">
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  );
}
