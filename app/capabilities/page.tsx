import type { Metadata } from "next";
import {
  CanAIDoThisGame,
  CapabilitiesFilterCards,
} from "@/components/CapabilitiesExplorer";
import { EditorialVisual } from "@/components/EditorialVisual";
import { OwnerChecklist } from "@/components/OwnerChecklist";
import { PageHeroBand } from "@/components/PageHeroBand";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "What can and can’t AI do? Filter by field to compare Good at and Be careful cards, play the quiz and check off key risks.",
};

export default function CapabilitiesPage() {
  return (
    <div>
      <PageHeroBand
        eyebrow="Strengths & limits"
        title="Capabilities"
        description="What can and can’t it do? Filter by field to see where AI tends to help and where human judgement stays essential."
        tint="sage"
      >
        <EditorialVisual
          src="/images/capabilities-light.jpg"
          alt="Serene light botanical sage sine-wave audio lines, delicate concentric vision rings and a minimal pastel dot matrix."
          priority
          caption="Speech, vision, language and pattern signals—paired with human review."
        />
      </PageHeroBand>

      <div className="mx-auto max-w-6xl space-y-20 px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <CapabilitiesFilterCards />
        <CanAIDoThisGame />
        <OwnerChecklist />
      </div>
    </div>
  );
}
