import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alex Morgan — Full-Stack Engineer",
  description:
    "Full-stack engineer specializing in React, Next.js, and Node.js. Building fast, beautiful, and accessible web experiences.",
  keywords: ["full-stack engineer", "React developer", "Next.js", "TypeScript", "portfolio"],
  authors: [{ name: "Alex Morgan" }],
  openGraph: {
    title: "Alex Morgan — Full-Stack Engineer",
    description: "Full-stack engineer specializing in React, Next.js, and Node.js.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const bodyClass = geistSans.variable + " " + geistMono.variable + " antialiased bg-slate-900 text-slate-100 min-h-screen";
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={bodyClass}>
        <ThemeProvider defaultTheme="dark">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
