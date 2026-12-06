"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { profile } from "@/data/profile";

const navItems = [
  { id: "home", label: "Home", href: "/" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [openPath, setOpenPath] = useState(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionMap = [
      { elId: "hero", navId: "home" },
      { elId: "projects", navId: "projects" },
      { elId: "about", navId: "about" },
      { elId: "contact", navId: "contact" },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sectionMap.find((s) => s.elId === entry.target.id);
            if (match) setActiveSection(match.navId);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    for (const item of sectionMap) {
      const node = document.getElementById(item.elId);
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, [pathname]);

  const isNavItemActive = (item) => {
    if (pathname.startsWith("/projects")) {
      return item.id === "projects";
    }
    if (pathname === "/resume") {
      return false;
    }
    return activeSection === item.id;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-background/60 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground"
          aria-label={`${profile.fullName} — Home`}
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface font-mono text-xs font-semibold text-accent transition-colors group-hover:border-accent/50">
            {profile.monogram}
          </span>
          <span className="hidden sm:inline font-medium">{profile.fullName}</span>
        </Link>

        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const active = isNavItemActive(item);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-foreground"
                    : "text-secondary-text hover:text-foreground"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/resume"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-surface-elevated"
          >
            <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-border bg-background md:hidden"
          >
            <nav
              className="mx-auto flex max-w-[1280px] flex-col gap-1 px-5 py-4"
              aria-label="Mobile navigation"
            >
              {navItems.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpenPath(null)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-surface-elevated text-foreground"
                        : "text-secondary-text hover:bg-surface hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/resume"
                onClick={() => setOpenPath(null)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground"
              >
                <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>View &amp; Download Resume</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
