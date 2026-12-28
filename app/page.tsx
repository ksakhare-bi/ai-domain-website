import { ArrowRight, Compass, Layers, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AskAIHome } from "@/components/AskAIHome";
import { EditorialVisual } from "@/components/EditorialVisual";
import { JourneyAccordion } from "@/components/JourneyAccordion";
import { SparkleIcon } from "@/components/LogoMark";
import { SarvamBannerThumb } from "@/components/SarvamBannerArt";
import statsData from "@/content/stats.json";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary();
const pageCards = dict.routes.filter((route) => route.href !== "/");

const CARD_VISUALS: Record<
  string,
  { src?: string; variant?: "story" | "business" | "trends" | "responsible" | "about"; alt: string }
> = {
  "/story": {
    src: "/images/story-timeline.jpg",
    alt: "Minimal indigo grid dissolving into neural flow curves and a geometric constellation",
  },
  "/how-it-works": {
    src: "/images/how-it-works-machine.jpg",
    alt: "Translucent vellum transformer layers threaded by indigo and saffron attention curves",
  },
  "/capabilities": {
    src: "/images/capabilities-light.jpg",
    alt: "Light sage wave lines, concentric vision rings and a pastel dot matrix",
  },
  "/business": {
    variant: "business",
    alt: "Five airy translucent pastel planes stacked vertically",
  },
  "/trends": {
    variant: "trends",
    alt: "Delicate orbital ellipses and pastel spheres around a minimal geometric core",
  },
  "/responsible": {
    variant: "responsible",
    alt: "Concentric sage and indigo protective symmetry rings",
  },
  "/about": {
    variant: "about",
    alt: "Minimal architectural lattice of soft overlapping pastel petal arcs",
  },
};

const PASTEL_BANNERS = [
  {
    bg: "bg-[linear-gradient(135deg,#dfe7ff_0%,#eef1ff_55%,#f6f8ff_100%)] dark:bg-[linear-gradient(135deg,#1d2647_0%,#171e36_100%)]",
    iconColor: "text-[#3333cc] dark:text-[#99a8ff]",
    Icon: Compass,
  },
  {
    bg: "bg-[linear-gradient(135deg,#fde3d3_0%,#fff0e6_55%,#fff8f3_100%)] dark:bg-[linear-gradient(135deg,#33221a_0%,#241914_100%)]",
    iconColor: "text-[#b84a1b] dark:text-[#f6a47e]",
    Icon: Layers,
  },
  {
    bg: "bg-[linear-gradient(135deg,#dcefd1_0%,#edf7e7_55%,#f6fbf3_100%)] dark:bg-[linear-gradient(135deg,#1d2e19_0%,#152113_100%)]",
    iconColor: "text-[#4c7a22] dark:text-[#a6d97e]",
    Icon: ShieldCheck,
  },
];

export const metadata: Metadata = {
  title: {
    absolute: `${dict.siteName} — ${dict.tagline}`,
  },
  description: dict.promise,
};

export default function HomePage() {
  return (
    <div className="pb-20 md:pb-0">
      {/* 1. Atmospheric Hero (Saffron → Periwinkle → White) */}
      <AskAIHome />

      <div className="mx-auto max-w-6xl space-y-24 px-4 pt-8 sm:px-6 lg:px-8">
        {/* 2. Key Figures Strip (Sarvam-style uppercase eyebrow + hairline grid) */}
        <section aria-labelledby="numbers-heading" className="space-y-8">
          <div className="text-center space-y-2">
            <p id="numbers-heading" className="eyebrow">
              AI today in three numbers
            </p>
            <p className="small-note text-[var(--fg-muted)]">
              From {statsData.reportName}
            </p>
          </div>

          <dl className="grid divide-y divide-[var(--border)] border-y border-[var(--border)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {statsData.homeHighlights.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col justify-between gap-4 px-6 py-8 text-center md:px-8"
              >
                <div className="space-y-2">
                  <dd className="font-display text-[36px] font-normal leading-none tracking-[-0.03em] text-[var(--fg)] sm:text-[44px]">
                    {stat.value}
                  </dd>
                  <dt className="text-[16px] font-medium leading-6 text-[var(--fg-secondary)]">
                    {stat.label}
                  </dt>
                  <p className="small-note text-[var(--fg-muted)]">{stat.context}</p>
                </div>
                <a
                  href={stat.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="small-note inline-flex min-h-11 items-center justify-center text-[var(--primary)] underline decoration-[var(--primary-border)] underline-offset-4 hover:decoration-[var(--primary)]"
                >
                  Source: {stat.sourceLabel}
                </a>
              </div>
            ))}
          </dl>
        </section>

        {/* 4. Horizontal Expanding Accordion (Sarvam 01–05 signature pattern) */}
        <section aria-labelledby="accordion-heading" className="space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="eyebrow">Guided journey</p>
              <h2 id="accordion-heading" className="section-heading">
                One clear path through AI.
              </h2>
              <p className="max-w-[56ch] text-[16px] text-[var(--fg-muted)]">
                How it works. What it can do. The business side. Current trends and
                everyday safety.
              </p>
            </div>
            <Link
              href="/how-it-works"
              className="btn-pill-light self-start px-5 text-[15px] md:self-auto"
            >
              Start the demo
            </Link>
          </div>

          <JourneyAccordion />
        </section>

        {/* 5. 3-Column Grainy Pastel Gradient Cards — Choose a Path */}
        <section aria-labelledby="journeys-heading" className="space-y-8">
          <div className="text-center space-y-2">
            <p className="eyebrow">User journeys</p>
            <h2 id="journeys-heading" className="section-heading">
              Choose your path
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {dict.userJourneys.map((journey, idx) => {
              const banner = PASTEL_BANNERS[idx] ?? PASTEL_BANNERS[0];
              const Icon = banner.Icon;
              return (
                <div
                  key={journey.visitor}
                  className="sarvam-card flex flex-col overflow-hidden"
                >
                  <div
                    className={`relative flex h-36 items-center justify-center overflow-hidden ${banner.bg}`}
                  >
                    <div aria-hidden="true" className="grain-overlay absolute inset-0" />
                    <Icon
                      className={`relative h-10 w-10 ${banner.iconColor}`}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div className="space-y-3">
                      <h3 className="text-[21px] font-medium text-[var(--fg)]">
                        {journey.visitor}
                      </h3>
                      <p className="small-note text-[var(--fg-muted)]">
                        {journey.endsWith}
                      </p>
                    </div>
                    <ul className="divide-y divide-[var(--border)] border-t border-[var(--border)] text-[14px]">
                      {journey.steps.map((step) => (
                        <li key={step.href}>
                          <Link
                            href={step.href}
                            className="flex min-h-11 items-center justify-between text-[var(--fg)] transition-colors hover:text-[var(--primary)]"
                          >
                            <span>{step.label}</span>
                            <ArrowRight
                              className="h-4 w-4 text-[var(--fg-muted)]"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Clean Unbordered Editorial Thumbnail Grid (Sarvam blog style) */}
        <section aria-labelledby="explore-heading" className="space-y-8">
          <div className="text-center space-y-2">
            <p className="eyebrow">All chapters</p>
            <h2 id="explore-heading" className="section-heading">
              Explore every page
            </h2>
          </div>

          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {pageCards.slice(0, 6).map((page, idx) => {
              const visual = CARD_VISUALS[page.href];
              return (
                <Link key={page.href} href={page.href} className="group block space-y-3">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)]">
                    {visual?.src ? (
                      <Image
                        src={visual.src}
                        alt={visual.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <SarvamBannerThumb
                        variant={visual?.variant ?? "business"}
                        alt={visual?.alt ?? page.title}
                      />
                    )}
                  </div>
                  <p className="text-[13px] text-[var(--fg-muted)]">
                    <span className="font-mono">{String(idx + 1).padStart(2, "0")}</span>{" "}
                    · Chapter
                  </p>
                  <h3 className="text-[18px] font-medium leading-[1.45] tracking-[-0.015em] text-[var(--fg)] transition-colors group-hover:text-[var(--primary)]">
                    {page.title} — {page.question}
                  </h3>
                </Link>
              );
            })}
          </div>

          <div className="pt-2 text-center">
            <Link href="/about" className="btn-pill-light px-6 text-[15px]">
              About &amp; Sources
            </Link>
          </div>
        </section>

        {/* 7. Who this site is for */}
        <section aria-labelledby="audience-heading" className="space-y-6">
          <div className="text-center space-y-2">
            <p className="eyebrow">Audience</p>
            <h2 id="audience-heading" className="section-heading">
              Who this site is for
            </h2>
          </div>

          <div className="grid gap-3 sm:hidden">
            {dict.audiences.map((row) => (
              <div key={row.visitor} className="sarvam-card space-y-2 p-5 text-[15px]">
                <p className="text-[18px] font-medium text-[var(--fg)]">{row.visitor}</p>
                <p className="text-[var(--fg-muted)]">
                  <strong className="font-medium text-[var(--fg)]">Wants:</strong>{" "}
                  {row.wants}
                </p>
                <p className="text-[var(--fg-muted)]">
                  <strong className="font-medium text-[var(--fg)]">Gets:</strong>{" "}
                  {row.gets}
                </p>
              </div>
            ))}
          </div>

          <div className="sarvam-card hidden overflow-x-auto sm:block">
            <table className="w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)]">
                  <th scope="col" className="px-6 py-4 font-medium text-[var(--fg)]">
                    Visitor
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium text-[var(--fg)]">
                    What they want to know
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium text-[var(--fg)]">
                    What the site gives them
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {dict.audiences.map((row) => (
                  <tr key={row.visitor}>
                    <th scope="row" className="px-6 py-4 font-medium text-[var(--fg)]">
                      {row.visitor}
                    </th>
                    <td className="px-6 py-4 text-[var(--fg-muted)]">{row.wants}</td>
                    <td className="px-6 py-4 text-[var(--fg-muted)]">{row.gets}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 8. Single Signature Midnight-Indigo Pre-Footer CTA Banner (Sarvam-style) */}
        <section
          aria-labelledby="cta-banner-heading"
          className="dark-cta-banner grain-overlay relative overflow-hidden rounded-2xl px-6 py-16 text-center text-white sm:px-12 sm:py-20"
        >
          <svg
            viewBox="0 0 800 300"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
            fill="none"
          >
            <ellipse cx="400" cy="300" rx="340" ry="220" stroke="#FFFFFF" strokeWidth="1" />
            <ellipse cx="400" cy="300" rx="240" ry="160" stroke="#FFFFFF" strokeWidth="1" />
            <ellipse cx="400" cy="300" rx="140" ry="100" stroke="#FFFFFF" strokeWidth="1" />
          </svg>
          <div className="relative mx-auto flex max-w-xl flex-col items-center gap-5">
            <SparkleIcon className="h-6 w-6 text-white" />
            <h2
              id="cta-banner-heading"
              className="text-balance font-display text-[28px] font-normal leading-[1.25] tracking-[-0.015em] text-white sm:text-[32px]"
            >
              Try how AI writes an answer, step by step.
            </h2>
            <p className="max-w-md text-[16px] text-white/80">
              No account needed. Split tokens and guess likely next words in
              your browser.
            </p>
            <Link
              href="/how-it-works"
              className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-7 text-[15px] font-medium text-[#1b2038] shadow-[0_8px_24px_-10px_rgba(0,0,0,0.45)] transition-transform hover:bg-[#f2f4fb] active:scale-[0.97]"
            >
              <span>Start the journey</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
