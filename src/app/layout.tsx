import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sanket Gupta | Premium Frontend Engineer & React Specialist",
  description: "Portfolio of Sanket Gupta, Frontend Developer specializing in React.js, Next.js, and TypeScript. Experience in building HRMS, secure payment interfaces, and analytics dashboards.",
  keywords: ["Sanket Gupta", "Frontend Developer", "React Developer", "Next.js", "TypeScript", "Gurgaon Developer", "Software Engineer"],
  authors: [{ name: "Sanket Gupta" }],
  openGraph: {
    title: "Sanket Gupta | Frontend Developer Portfolio",
    description: "Results-driven Frontend Developer specializing in React, Next.js, and high-performance user interfaces.",
    url: "https://github.com/sankethcc",
    type: "website",
    siteName: "Sanket Gupta Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanket Gupta | Frontend Developer",
    description: "Specializing in React, Next.js, and clean visual layouts.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-indigo-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
