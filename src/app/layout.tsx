import type { Metadata } from "next";
import "./globals.css";
import LayoutClient from "@/components/LayoutClient";

export const metadata: Metadata = {
  title: "Vignesh - Mechanical Engineering Portfolio",
  description: "Portfolio of Vignesh, a 3rd-year Mechanical Engineering student at Bannari Amman Institute of Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" data-theme="dark">
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <LayoutClient>
          {children}
        </LayoutClient>
      </body>
    </html>
  );
}
