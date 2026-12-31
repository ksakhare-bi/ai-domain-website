import type { Metadata } from "next";
import { EditorialVisual } from "@/components/EditorialVisual";
import { NestedAIDiagram } from "@/components/HowItWorksIllustrations";
import { HowItWorksStudio } from "@/components/HowItWorksStudio";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { PageHeroBand } from "@/components/PageHeroBand";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/site";

const dict = getDictionary();

export const metadata: Metadata = buildPageMetadata({
  title: "How AI Works: Tokens, Training & Prediction",
  description:
    "See what happens when you ask AI a question. Try interactive demos for data, training, tokens, next-word prediction, and fact-checking right in your browser.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <div>
      <BreadcrumbJsonLd name="How it works" path="/how-it-works" />
      <PageHeroBand
        eyebrow="Interactive guide"
        title="How it works"
        description="What happens when I ask AI something? Read each short explanation beside a live demo, and step through all five ideas."
        tint="lavender"
      >
        <EditorialVisual
          src="/images/how-it-works-machine.jpg"
          alt="Translucent frosted-vellum horizontal transformer layers threaded by delicate royal indigo and soft saffron attention curves."
          priority
          caption="Layered attention networks transform input pieces into likely next tokens."
        />
      </PageHeroBand>

      <div className="mx-auto max-w-6xl space-y-20 px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <HowItWorksStudio />

        <section aria-labelledby="nested-heading" className="space-y-8">
          <div className="mx-auto max-w-2xl space-y-2 text-center">
            <p className="eyebrow">Key terms</p>
            <h2 id="nested-heading" className="section-heading">
              How the main terms fit together
            </h2>
            <p className="text-[16px] leading-7 text-[var(--fg-muted)]">
              People often use these words interchangeably, yet each sits inside the
              previous one.
            </p>
          </div>

          <NestedAIDiagram />

          {/* Clean open hairline-divided 4-column strip (no boxed cards) */}
          <dl className="grid divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {dict.aiLayers.map((layer, idx) => (
              <div key={layer.id} className="space-y-2 py-6 sm:px-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--primary)]">
                  0{idx + 1}
                </span>
                <dt className="text-[18px] font-medium text-[var(--fg)]">
                  {layer.name}
                </dt>
                <dd className="small-note text-[var(--fg-muted)]">
                  {layer.explanation}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
