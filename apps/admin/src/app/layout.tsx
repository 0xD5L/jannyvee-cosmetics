import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { VERIFIED_STORE_FACTS } from "@jannyvee/shared";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `Admin — ${VERIFIED_STORE_FACTS.name}`,
    template: `%s | Admin — ${VERIFIED_STORE_FACTS.name}`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-screen bg-[#F6F4F0] text-[#1E1714] antialiased">
        {children}
      </body>
    </html>
  );
}
