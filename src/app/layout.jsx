import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { profile } from "@/data/profile";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.fullName} | Software & Agentic AI Engineer`,
    template: `%s | ${profile.fullName}`,
  },
  description:
    "Portfolio of Prakash Ramavath — 3rd-year Computer Science (AI & ML) undergraduate at Polaris School of Technology building governed multi-agent AI systems (LangGraph, MCP), FastAPI backends, and full-stack Next.js platforms.",
  keywords: [
    "Prakash Ramavath",
    "Software Engineering Intern",
    "Agentic AI Engineer",
    "Full Stack Engineer",
    "LangGraph",
    "Model Context Protocol",
    "MCP",
    "FastAPI",
    "Next.js",
    "Python",
    "Docker",
    "PostgreSQL",
    "Polaris School of Technology",
  ],
  authors: [{ name: profile.fullName, url: profile.socials.github.url }],
  creator: profile.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.siteUrl,
    title: `${profile.fullName} | Software & Agentic AI Engineer`,
    description:
      "8 end-to-end systems spanning governed LangGraph multi-agent platforms, Docker-sandboxed AI engineering workflows, and full-stack Next.js applications.",
    siteName: `${profile.fullName} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} | Software & Agentic AI Engineer`,
    description:
      "CS (AI & ML) undergraduate building multi-agent AI systems, FastAPI backends, and Next.js web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    givenName: "Prakash",
    familyName: "Ramavath",
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    jobTitle: profile.roleLine,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Polaris School of Technology",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressCountry: "IN",
    },
    sameAs: [
      profile.socials.github.url,
      profile.socials.linkedin.url,
      profile.socials.leetcode.url,
      profile.socials.codechef.url,
      profile.socials.geeksforgeeks.url,
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${jetbrainsMono.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-foreground"
          >
            Skip to main content
          </a>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
