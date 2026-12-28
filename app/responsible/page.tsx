import type { Metadata } from "next";
import { PageHeroBand } from "@/components/PageHeroBand";
import { ResponsibleSplit } from "@/components/ResponsibleSplit";
import { SarvamBannerArt } from "@/components/SarvamBannerArt";

export const metadata: Metadata = {
  title: "Responsible AI",
  description:
    "What can go wrong with AI? Review incident figures beside seven expandable risk areas and five everyday safety tips.",
};

export default function ResponsiblePage() {
  return (
    <div>
      <PageHeroBand
        eyebrow="Safety & ethics"
        title="Responsible AI"
        description="What can go wrong? Explore incident trends beside seven key risks and five everyday safety tips."
        tint="sage"
      >
        <SarvamBannerArt
          variant="responsible"
          compact
          alt="Serene concentric sage green and indigo protective symmetry rings around a calm warm saffron focal center."
          caption="Verification, privacy, fairness, energy awareness and clear rules keep AI safer."
        />
      </PageHeroBand>

      <div className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 lg:px-8">
        <ResponsibleSplit />
      </div>
    </div>
  );
}
