import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata = {
  title: "Prakash Ramavath | Agentic AI & Full-Stack Developer",
  description: "Portfolio of Prakash Ramavath — 3rd-year CS student building autonomous multi-agent systems (LangGraph, MCP), agentic AI architectures, and production-grade full-stack platforms. Featuring 8 projects. Seeking SWE Internships.",
  keywords: [
    "Prakash Ramavath",
    "Software Engineering Intern",
    "Full Stack Developer",
    "Agentic AI",
    "AI Agents",
    "LangGraph",
    "MCP",
    "Multi-Agent Systems",
    "Next.js",
    "FastAPI",
    "Python",
    "AI Systems",
    "Developer Portfolio"
  ],
  authors: [{ name: "Prakash Ramavath", url: "https://github.com/prakashramav" }],
  creator: "Prakash Ramavath",
  metadataBase: new URL("https://arjun-prakash.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://arjun-prakash.vercel.app",
    title: "Prakash Ramavath | Agentic AI & Full-Stack Developer",
    description: "CS student building 8 production-grade projects: autonomous multi-agent systems (LangGraph, MCP), agentic AI architectures, and full-stack web platforms. Seeking SWE internships.",
    siteName: "Prakash Ramavath Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prakash Ramavath | Agentic AI & Full-Stack Developer",
    description: "CS student building autonomous multi-agent systems, agentic AI architectures, and full-stack platforms. 8 featured projects. Seeking SWE internships.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
