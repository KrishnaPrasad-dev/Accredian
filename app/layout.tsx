import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Accredian Enterprise | Corporate Training Solutions",
  description:
    "Accredian Enterprise helps organizations upskill teams with tailored corporate training, domain-led programs, and measurable learning outcomes.",
  keywords: [
    "Accredian",
    "enterprise learning",
    "corporate training",
    "workforce upskilling",
    "leadership training",
    "gen ai training",
  ],
  openGraph: {
    title: "Accredian Enterprise | Corporate Training Solutions",
    description:
      "Tailored enterprise training programs designed to build high-performance teams and measurable business impact.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accredian Enterprise | Corporate Training Solutions",
    description:
      "Tailored enterprise training programs designed to build high-performance teams and measurable business impact.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
