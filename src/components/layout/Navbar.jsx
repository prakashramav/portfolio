"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { profile } from "@/data/profile";

const navItems = [
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isNavActive = (item) => {
    if (item.id === "projects" && pathname.startsWith("/projects")) {
      return true;
    }
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "border-b border-border/60 bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground"
          aria-label={`${profile.fullName} — Home`}
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent-border bg-accent-soft font-heading text-xs font-bold tracking-tight text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
            {profile.monogram}
          </span>
          <span className="truncate font-heading text-sm font-semibold text-foreground sm:text-base">
            {profile.fullName}
          </span>
        </Link>

        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const active = isNavActive(item);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-accent-soft text-accent"
                    : "text-secondary-text hover:bg-surface-elevated hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          <Link
            href="/resume"
            aria-current={pathname === "/resume" ? "page" : undefined}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              pathname === "/resume"
                ? "border-accent bg-accent text-accent-foreground"
                : "border-accent-border bg-surface text-foreground hover:border-accent hover:bg-accent-soft hover:text-accent"
            }`}
          >
            <FileText className="h-3.5 w-3.5 text-current" aria-hidden="true" />
            <span>Résumé</span>
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-accent-border md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-surface md:hidden"
        >
          <nav
            className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-4 sm:px-6"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => {
              const active = isNavActive(item);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpenPath(null)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-accent-soft text-accent"
                      : "text-secondary-text hover:bg-surface-elevated hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/resume"
              onClick={() => setOpenPath(null)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Résumé</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
