import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary();

const learnLinks = [
  { href: "/story", label: "Story of AI" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/capabilities", label: "Capabilities" },
];

const contextLinks = [
  { href: "/business", label: "Business of AI" },
  { href: "/trends", label: "Trends" },
  { href: "/responsible", label: "Responsible AI" },
];

const siteLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="footer-surface mt-24 border-t border-[var(--border-subtle)] overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-28 sm:px-6 md:pb-10 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <div className="space-y-4">
            <Link href="/" className="inline-flex min-h-11 items-center rounded-lg">
              <LogoMark name={dict.siteName} />
            </Link>
            <p className="font-display text-[20px] text-[var(--fg)]">
              {dict.tagline}
            </p>
            <p className="small-note max-w-sm text-[var(--fg-muted)]">
              {dict.promise}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3"
          >
            <div className="space-y-3">
              <h3 className="font-mono text-[12px] font-normal uppercase tracking-[0.1em] text-[var(--fg)]">
                Learn
              </h3>
              <ul className="space-y-1">
                {learnLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-[16px] text-[var(--fg-muted)] transition-colors hover:text-[var(--primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-[12px] font-normal uppercase tracking-[0.1em] text-[var(--fg)]">
                Explore
              </h3>
              <ul className="space-y-1">
                {contextLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-[16px] text-[var(--fg-muted)] transition-colors hover:text-[var(--primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-[12px] font-normal uppercase tracking-[0.1em] text-[var(--fg)]">
                Site
              </h3>
              <ul className="space-y-1">
                {siteLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-[16px] text-[var(--fg-muted)] transition-colors hover:text-[var(--primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="small-note mt-12 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-[var(--fg-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>{dict.footer.simulatedNote}</p>
          <p>{dict.footer.languageNote}</p>
        </div>
      </div>

      {/* Sarvam-inspired giant subtle display wordmark flourish */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-4 pb-24 text-center md:pb-3"
      >
        <p className="font-display text-[14vw] font-medium leading-[1.08] tracking-[-0.04em] text-transparent bg-clip-text bg-[linear-gradient(120deg,rgba(238,121,68,0.26)_0%,rgba(85,106,220,0.28)_50%,rgba(110,163,53,0.22)_100%)]">
          ai explained
        </p>
      </div>
    </footer>
  );
}
