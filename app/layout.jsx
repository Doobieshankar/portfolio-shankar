import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Spotlight from "@/components/Spotlight";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "Portfolio - Shankar D | AI Software Engineer",
  description:
    "Shankar D - AI Software Engineer building multi-agent GenAI systems with LangGraph, RAG, MCP tools, and LLM function calling, plus full-stack apps with Python, Django REST Framework, React, and Next.js.",
  keywords: [
    "Shankar D",
    "AI Software Engineer",
    "GenAI",
    "Multi-Agent Systems",
    "RAG",
    "LangGraph",
    "MCP",
    "Full Stack Developer",
    "Python",
    "Django REST Framework",
    "React",
    "Next.js",
    "Bengaluru Developer",
  ],
  authors: [{ name: "Shankar D" }],
  creator: "Shankar D",
  openGraph: {
    title: "Shankar D | AI Software Engineer Portfolio",
    description:
      "Explore my work on multi-agent GenAI platforms, RAG, and full-stack apps built with Python, Django, React, and Next.js.",
    url: "https://portfolio-shankar-beryl.vercel.app", // replace with your domain
    siteName: "Shankar Portfolio",
    images: [
      {
        url: "https://portfolio-shankar-beryl.vercel.app/preview.png", // add your preview image
        width: 1200,
        height: 630,
        alt: "Shankar D Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shankar D | AI Software Engineer",
    description:
      "Portfolio of Shankar D, showcasing GenAI, multi-agent systems, and full-stack projects in Python, React, and Next.js.",
    images: ["https://portfolio-shankar-beryl.vercel.app/preview.png"], // same preview image
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="aurora" aria-hidden />
        <div className="grain" aria-hidden />
        <Spotlight />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster theme="dark" />
      </body>
    </html>
  );
}
