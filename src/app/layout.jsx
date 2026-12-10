import { DM_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { profile } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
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
    default: `${profile.fullName} | Full-Stack Developer & Applied AI Builder`,
    template: `%s | ${profile.fullName}`,
  },
  description:
    "Portfolio of Prakash Ramavath — B.Tech CSE (AI/ML) student at Polaris School of Technology (Class of 2028) building full-stack web platforms and governed applied AI workflows.",
  keywords: [
    "Prakash Ramavath",
    "Full-Stack Developer",
    "Applied AI Builder",
    "Agentic AI",
    "LangGraph",
    "Model Context Protocol",
    "Next.js",
    "FastAPI",
    "Express",
    "PostgreSQL",
    "MongoDB",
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
    title: `${profile.fullName} | Full-Stack Developer & Applied AI Builder`,
    description:
      "Nine interactive engineering projects across full-stack web systems, governed multi-agent AI workflows, and frontend problem solving.",
    siteName: `${profile.fullName} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} | Full-Stack Developer & Applied AI Builder`,
    description:
      "B.Tech CSE (AI/ML) student at Polaris School of Technology building full-stack applications and governed AI workflows.",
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
        className={`${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-foreground"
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
