import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { StarsBackground } from "@/components/ui/stars-background";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { Toaster } from "@/components/ui/sonner";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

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
    <html lang="en" suppressHydrationWarning>
      <body
        className={` ${poppins.variable} ${openSans.variable} antialiased relative`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <StarsBackground />
          <ShootingStars
            minSpeed={10}
            maxSpeed={30}
            minDelay={4200}
            maxDelay={8700}
            starWidth={10}
            starHeight={2}
          />
          <div className="mt-6">{children}</div>
          <Footer />
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
