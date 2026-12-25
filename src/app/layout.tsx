
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Everglim — Learn from the Best",
    template: "%s | Everglim",
  },
  icons: {
    icon: "/favicon.ico",
  },
  description:
    "Discover expert teachers, explore courses, and build skills with Everglim — your online learning marketplace.",
  applicationName: "Everglim",
  keywords: [
    "Everglim",
    "online learning",
    "online courses",
    "Bangladesh",
    "teachers",
    "education",
  ],
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
          <Navbar />
        {children}
        <Footer />

      </body>
    </html>
  );
}
