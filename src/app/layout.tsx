import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ren - Developer & Anime Enthusiast",
  description:
    "Personal portfolio website with anime tracking functionality. Showcasing projects, blog posts, and anime collections.",
  keywords: [
    "developer",
    "anime",
    "portfolio",
    "blog",
    "programming",
    "web development",
  ],
  authors: [{ name: "Ren" }],
  openGraph: {
    title: "Ren - Developer & Anime Enthusiast",
    description: "Personal portfolio website with anime tracking functionality",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ren - Developer & Anime Enthusiast",
    description: "Personal portfolio website with anime tracking functionality",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
