import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Lotus Academy — Where Academic Excellence Blooms",
  description:
    "Empowering young minds with a world-class foundation in Mathematics and Science. Designed for grades 1–12. Experience bespoke, case-based learning at Lotus Academy.",
  keywords: [
    "Lotus Academy",
    "Mathematics",
    "Science",
    "Education",
    "Grades 1-12",
    "Competitive Exams",
    "Mentorship",
    "Academic Excellence",
  ],
  authors: [{ name: "Lotus Academy" }],
  icons: {
    icon: "/assets/lotus-logo.png",
  },
  openGraph: {
    title: "Lotus Academy — Where Academic Excellence Blooms",
    description:
      "Empowering young minds with world-class Mathematics and Science education for grades 1–12.",
    siteName: "Lotus Academy",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}