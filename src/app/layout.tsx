import type { Metadata } from "next";
import "./globals.css";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";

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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-black text-white">
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
    </html>
  );
}
