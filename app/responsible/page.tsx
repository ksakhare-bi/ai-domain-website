import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { PageHeroBand } from "@/components/PageHeroBand";
import { ResponsibleSplit } from "@/components/ResponsibleSplit";
import { SarvamBannerArt } from "@/components/SarvamBannerArt";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Responsible AI: Risks, Safety & Incidents",
  description:
    "Learn what can go wrong with AI across wrong answers, bias, privacy, deepfakes, jobs, energy use, and regulation, with five everyday safety habits to follow.",
  path: "/responsible",
});

export default function ResponsiblePage() {
  return (
    <div>
      <BreadcrumbJsonLd name="Responsible AI" path="/responsible" />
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
