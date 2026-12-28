"use client";

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark, SparkleIcon } from "@/components/LogoMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary();

const learnRoutes = [
  { href: "/story", title: "Story of AI", question: "How did we get here?" },
  {
    href: "/how-it-works",
    title: "How it works",
    question: "What happens when I ask AI something?",
  },
  {
    href: "/capabilities",
    title: "Capabilities",
    question: "What can and can’t it do?",
  },
  {
    href: "/responsible",
    title: "Responsible AI",
    question: "What can go wrong?",
  },
  {
    href: "/about",
    title: "About",
    question: "Who made this, and from which sources?",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const learnRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isLearnActive = learnRoutes.some((route) => route.href === pathname);

  function openLearnMenu() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setLearnOpen(true);
  }

  function scheduleCloseLearnMenu() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setLearnOpen(false);
      closeTimerRef.current = null;
    }, 140);
  }

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setLearnOpen(false);
      }
    }
    function handleClickOutside(event: MouseEvent) {
      if (learnRef.current && !learnRef.current.contains(event.target as Node)) {
        setLearnOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim announcement strip (Sarvam-inspired) */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-2 text-center">
        <Link
          href="/trends"
          className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.015em] text-[var(--fg)] transition-colors hover:text-[var(--primary)] sm:text-[14px]"
        >
          <SparkleIcon className="h-3.5 w-3.5 text-[var(--primary-bright)]" />
          <span>Trends updated 28 December 2026 — see what is happening in AI now</span>
          <ArrowRight className="h-3.5 w-3.5 text-[var(--fg-muted)]" aria-hidden="true" />
        </Link>
      </div>

      {/* Main navigation row */}
      <div
        className={`transition-colors duration-200 ${
          scrolled
            ? "border-b border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-md"
            : "border-b border-transparent bg-[var(--bg)]/85 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={() => {
              setMenuOpen(false);
              setLearnOpen(false);
            }}
            className="inline-flex min-h-11 items-center rounded-lg pr-2 transition-opacity hover:opacity-80"
          >
            <LogoMark name={dict.siteName} />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            <div
              ref={learnRef}
              className="relative"
              onMouseEnter={openLearnMenu}
              onMouseLeave={scheduleCloseLearnMenu}
            >
              <button
                type="button"
                aria-expanded={learnOpen}
                aria-controls="learn-menu"
                onClick={() => setLearnOpen((open) => !open)}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[16px] font-normal transition-colors ${
                  isLearnActive || learnOpen
                    ? "text-[var(--primary)]"
                    : "text-[var(--fg)] hover:text-[var(--primary)]"
                }`}
              >
                <span>Learn</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform ${
                    learnOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {learnOpen && (
                <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-2">
                  <div
                    id="learn-menu"
                    role="menu"
                    aria-label="Learn pages"
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-sm"
                  >
                    {learnRoutes.map((route) => {
                      const isActive = pathname === route.href;
                      return (
                        <Link
                          key={route.href}
                          href={route.href}
                          role="menuitem"
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => setLearnOpen(false)}
                          className={`block min-h-11 rounded-xl px-4 py-2.5 transition-colors ${
                            isActive
                              ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                              : "text-[var(--fg)] hover:bg-[var(--surface-subtle)]"
                          }`}
                        >
                          <span className="block text-[15px] font-medium">
                            {route.title}
                          </span>
                          <span className="block text-[13px] text-[var(--fg-muted)]">
                            {route.question}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/business"
              aria-current={pathname === "/business" ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-[16px] font-normal transition-colors ${
                pathname === "/business"
                  ? "text-[var(--primary)]"
                  : "text-[var(--fg)] hover:text-[var(--primary)]"
              }`}
            >
              Business
            </Link>

            <Link
              href="/trends"
              aria-current={pathname === "/trends" ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-[16px] font-normal transition-colors ${
                pathname === "/trends"
                  ? "text-[var(--primary)]"
                  : "text-[var(--fg)] hover:text-[var(--primary)]"
              }`}
            >
              Trends
            </Link>

            <Link
              href="/about"
              aria-current={pathname === "/about" ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-[16px] font-normal transition-colors ${
                pathname === "/about"
                  ? "text-[var(--primary)]"
                  : "text-[var(--fg)] hover:text-[var(--primary)]"
              }`}
            >
              About
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Link
              href="/how-it-works"
              className="btn-pill-dark hidden whitespace-nowrap px-5 text-[15px] md:inline-flex"
            >
              Try Demo
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] transition-colors hover:border-[var(--primary)] md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-b border-[var(--border)] bg-[var(--surface)] px-4 py-4 md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1">
            {dict.routes.map((route) => {
              const isActive = pathname === route.href;
              return (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block min-h-11 rounded-xl px-4 py-2.5 transition-colors ${
                      isActive
                        ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                        : "text-[var(--fg)] hover:bg-[var(--surface-subtle)]"
                    }`}
                  >
                    <span className="block text-[15px] font-medium">
                      {route.title}
                    </span>
                    <span className="block text-[13px] text-[var(--fg-muted)]">
                      {route.question}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
