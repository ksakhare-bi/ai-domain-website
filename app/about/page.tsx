import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { PageHeroBand } from "@/components/PageHeroBand";
import { SarvamBannerArt } from "@/components/SarvamBannerArt";
import AboutNote from "@/content/about-note.mdx";
import statsData from "@/content/stats.json";
import trendsData from "@/content/trends.json";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "About & Sources for This AI Guide",
  description:
    "Learn what AI Explained covers, how the browser-based interactive demos work without an account, and inspect every public source cited across the guide.",
  path: "/about",
});

const referencedSources = [
  {
    label: "Global corporate AI investment (Stanford AI Index 2026 digest)",
    url: statsData.business.corporateInvestment.sourceUrl,
  },
  {
    label: "Organisation adoption and generative AI reach (Stanford AI Index 2026 summary)",
    url: statsData.business.adoptionSource.url,
  },
  {
    label: "Agents at full scale and documented AI incidents (AI Index analysis)",
    url: statsData.business.agentsAtFullScale.sourceUrl,
  },
  ...trendsData.items.flatMap((item) => item.sources),
];

export default function AboutPage() {
  return (
    <div>
      <BreadcrumbJsonLd name="About" path="/about" />
      <PageHeroBand
        eyebrow="About AI Explained"
        title="About"
        description="What this site covers, how the interactive examples work, and the sources behind the figures."
        tint="lavender"
      >
        <SarvamBannerArt
          variant="about"
          compact
          alt="Minimal pastel architectural lattice of soft overlapping petal arcs and grid points."
          caption="Plain-language explanations joined in one calm, interactive journey."
        />
      </PageHeroBand>

      {/* Split editorial manifesto + numbered citations directory */}
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <section className="rounded-2xl bg-[var(--surface-subtle)] p-7 sm:p-9">
            <AboutNote />
          </section>

          <section aria-labelledby="sources-heading" className="space-y-4">
            <p className="eyebrow">Citations directory</p>
            <h2 id="sources-heading" className="section-heading">
              Sources referenced on this site
            </h2>
            <p className="small-note text-[var(--fg-muted)]">{statsData.caveat}</p>

            <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {referencedSources.map((source, idx) => (
                <li key={`${source.label}-${source.url}`}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-14 items-center justify-between gap-4 py-4 text-[15px] transition-colors hover:text-[var(--primary)]"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[12px] text-[var(--fg-muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-normal text-[var(--fg)] group-hover:text-[var(--primary)]">
                        {source.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[var(--fg-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--primary)]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
