"use client";

import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SarvamBannerThumb } from "@/components/SarvamBannerArt";

interface AccordionSlide {
  id: string;
  num: string;
  title: string;
  question: string;
  description: string;
  href: string;
  cta: string;
  image?: string;
  imageAlt: string;
  artVariant?: "business" | "responsible";
}

const SLIDES: AccordionSlide[] = [
  {
    id: "story",
    num: "01",
    title: "Story of AI",
    question: "How did we get here?",
    description:
      "Walk through seven turning points from 1950 to 2025–26, clicking any year to read a plain-language explanation.",
    href: "/story",
    cta: "Explore Story",
    image: "/images/story-timeline.jpg",
    imageAlt: "Minimal indigo grid dissolving into neural flow curves and a geometric constellation",
  },
  {
    id: "how-it-works",
    num: "02",
    title: "How it works",
    question: "What happens when I ask AI something?",
    description:
      "Step through data, training, tokens, prediction and checking beside live interactive demos you can type into.",
    href: "/how-it-works",
    cta: "Try How it works",
    image: "/images/how-it-works-machine.jpg",
    imageAlt: "Translucent vellum transformer layers connected by indigo and saffron curves",
  },
  {
    id: "capabilities",
    num: "03",
    title: "Capabilities",
    question: "What can and can’t it do?",
    description:
      "Filter by field to see cards marked Good at or Be careful, test yourself in the quiz, and run the owner checklist.",
    href: "/capabilities",
    cta: "Check Capabilities",
    image: "/images/capabilities-light.jpg",
    imageAlt: "Pastel sage wave lines, concentric vision rings and a minimal dot matrix",
  },
  {
    id: "business",
    num: "04",
    title: "Business of AI",
    question: "Who builds it, who pays, where is the value?",
    description:
      "Explore five stacked industry layers—from Chips to Services—plus investment and adoption figures from Stanford’s AI Index 2026.",
    href: "/business",
    cta: "Explore Business",
    artVariant: "business",
    imageAlt: "Five airy translucent pastel planes stacked vertically",
  },
  {
    id: "responsible",
    num: "05",
    title: "Responsible AI",
    question: "What can go wrong?",
    description:
      "One risk per section covering wrong answers, bias, privacy, deepfakes, jobs, energy and regulation—ending with five safety tips.",
    href: "/responsible",
    cta: "Read Safety Guide",
    artVariant: "responsible",
    imageAlt: "Concentric sage and indigo protective symmetry rings",
  },
];

export function JourneyAccordion() {
  const [activeId, setActiveId] = useState(SLIDES[1].id);

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]">
      {/* Desktop horizontal expanding accordion */}
      <div className="hidden h-[440px] lg:flex">
        {SLIDES.map((slide, idx) => {
          const isOpen = slide.id === activeId;
          return (
            <div
              key={slide.id}
              className={`relative flex transition-all duration-300 ease-out ${
                idx > 0 ? "border-l border-[var(--border-strong)]" : ""
              } ${isOpen ? "flex-[10] min-w-0" : "flex-[0_0_72px]"}`}
            >
              {isOpen ? (
                <div className="showcase-glow flex w-full flex-col justify-between gap-6 p-8 md:flex-row md:items-center">
                  <div className="flex max-w-md flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <span className="font-mono text-[12px] text-[var(--primary)]">
                        {slide.num} / 05
                      </span>
                      <h3 className="font-display text-[26px] font-medium leading-[1.18] tracking-[-0.02em] text-[var(--fg)]">
                        {slide.title}
                      </h3>
                      <p className="text-[16px] font-medium text-[var(--fg-secondary)]">
                        {slide.question}
                      </p>
                      <p className="text-[15px] leading-7 text-[var(--fg-muted)]">
                        {slide.description}
                      </p>
                    </div>
                    <div>
                      <Link href={slide.href} className="btn-pill-dark px-5 text-[14px]">
                        <span>{slide.cta}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="relative aspect-[16/10] w-full max-w-[390px] shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]">
                    {slide.image ? (
                      <Image
                        src={slide.image}
                        alt={slide.imageAlt}
                        fill
                        sizes="390px"
                        className="object-cover"
                      />
                    ) : (
                      <SarvamBannerThumb
                        variant={slide.artVariant ?? "business"}
                        alt={slide.imageAlt}
                      />
                    )}
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveId(slide.id)}
                  aria-expanded={false}
                  aria-label={`Open ${slide.title}`}
                  className="flex h-full w-full flex-col items-center justify-between py-6 text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)]"
                >
                  <span className="font-mono text-[12px]">{slide.num}</span>
                  <span
                    style={{ writingMode: "vertical-rl" }}
                    className="rotate-180 text-[15px] font-medium tracking-wide"
                  >
                    {slide.title}
                  </span>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile & tablet vertical accordion */}
      <div className="divide-y divide-[var(--border-strong)] lg:hidden">
        {SLIDES.map((slide) => {
          const isOpen = slide.id === activeId;
          return (
            <div key={slide.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveId(slide.id)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[12px] text-[var(--primary)]">
                    {slide.num}
                  </span>
                  <span className="font-display text-[22px] font-medium text-[var(--fg)]">
                    {slide.title}
                  </span>
                </span>
                <Plus
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-[var(--fg-muted)] transition-transform ${
                    isOpen ? "rotate-45 text-[var(--primary)]" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="showcase-glow space-y-4 px-5 pb-6">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]">
                    {slide.image ? (
                      <Image
                        src={slide.image}
                        alt={slide.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover"
                      />
                    ) : (
                      <SarvamBannerThumb
                        variant={slide.artVariant ?? "business"}
                        alt={slide.imageAlt}
                      />
                    )}
                  </div>
                  <p className="text-[15px] font-medium text-[var(--fg)]">
                    {slide.question}
                  </p>
                  <p className="text-[14px] leading-6 text-[var(--fg-muted)]">
                    {slide.description}
                  </p>
                  <Link href={slide.href} className="btn-pill-dark px-5 text-[14px]">
                    <span>{slide.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
