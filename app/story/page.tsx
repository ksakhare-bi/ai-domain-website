import type { Metadata } from "next";
import { EditorialVisual } from "@/components/EditorialVisual";
import { PageHeroBand } from "@/components/PageHeroBand";
import { Timeline } from "@/components/Timeline";

export const metadata: Metadata = {
  title: "Story of AI",
  description:
    "How did we get here? Tap through a vertical timeline of key AI milestones from 1950 to 2025–26.",
};

export default function StoryPage() {
  return (
    <div>
      <PageHeroBand
        eyebrow="Timeline · 1950–2026"
        title="Story of AI"
        description="How did we get here? Scroll through seven key moments and tap any year to expand its plain-language explanation."
        tint="lavender"
      >
        <EditorialVisual
          src="/images/story-timeline.jpg"
          alt="Fine indigo mathematical grid dissolving into curved attention-flow lines and a geometric star constellation lattice."
          priority
          caption="From early rule-based grids to neural attention and multi-step AI agents."
        />
      </PageHeroBand>

      <div className="mx-auto max-w-5xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <Timeline />
      </div>
    </div>
  );
}
