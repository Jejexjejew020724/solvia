import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SOLVIA | Solar Desalination Dashboard",
  description:
    "Real-time monitoring dashboard for the SOLVIA solar desalination system in Bunaken, Indonesia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-white text-deep_space_blue antialiased min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
