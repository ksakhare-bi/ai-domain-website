type ArtVariant = "story" | "business" | "trends" | "responsible" | "about";

interface SarvamBannerArtProps {
  variant: ArtVariant;
  alt: string;
  caption?: string;
  compact?: boolean;
}

const VARIANT_BG: Record<ArtVariant, string> = {
  story:
    "bg-[radial-gradient(ellipse_70%_80%_at_18%_20%,#dfe6ff_0%,transparent_65%),radial-gradient(ellipse_60%_70%_at_88%_78%,#fde7d6_0%,transparent_65%),linear-gradient(135deg,#f6f8ff_0%,#fcfbfd_100%)]",
  business:
    "bg-[radial-gradient(ellipse_70%_80%_at_20%_80%,#dfe7ff_0%,transparent_65%),radial-gradient(ellipse_60%_70%_at_85%_18%,#fde9da_0%,transparent_65%),linear-gradient(135deg,#fcfcfc_0%,#f1f4ff_100%)]",
  trends:
    "bg-[radial-gradient(ellipse_75%_85%_at_15%_85%,#fde3d1_0%,transparent_65%),radial-gradient(ellipse_65%_75%_at_85%_18%,#dde5ff_0%,transparent_65%),linear-gradient(135deg,#fffaf6_0%,#f7f9ff_100%)]",
  responsible:
    "bg-[radial-gradient(ellipse_70%_85%_at_18%_25%,#e1f0d9_0%,transparent_65%),radial-gradient(ellipse_65%_75%_at_86%_75%,#e5ebff_0%,transparent_65%),linear-gradient(135deg,#f6fbf4_0%,#fcfcfc_100%)]",
  about:
    "bg-[radial-gradient(ellipse_70%_85%_at_20%_25%,#e4eaff_0%,transparent_65%),radial-gradient(ellipse_60%_75%_at_82%_80%,#fdebdf_0%,transparent_65%),linear-gradient(135deg,#fcfcfc_0%,#f5f7ff_100%)]",
};

function BannerSvg({ variant, label }: { variant: ArtVariant; label: string }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 960 540"
      className="relative h-full w-full"
      fill="none"
    >
      {variant === "story" && (
        <>
          {/* Left subtle mathematical grid fading out */}
          <g stroke="#556adc" strokeOpacity="0.18" strokeWidth="1">
            {[110, 160, 210, 260, 310, 360].map((y) => (
              <line key={y} x1="60" y1={y} x2="360" y2={y} />
            ))}
            {[80, 130, 180, 230, 280, 330].map((x) => (
              <line key={x} x1={x} y1="110" x2={x} y2="360" />
            ))}
          </g>
          {/* Flowing attention curves left → right */}
          <path d="M80 340 C240 340, 300 220, 480 250 C620 274, 680 180, 760 265" stroke="#556adc" strokeOpacity="0.45" strokeWidth="2" />
          <path d="M80 290 C260 290, 340 160, 520 210 C640 245, 700 220, 760 265" stroke="#ee7944" strokeOpacity="0.42" strokeWidth="1.6" />
          <path d="M120 370 C300 370, 390 280, 560 300 C650 310, 710 290, 760 265" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2.2" />
          {/* Right blooming radial constellation */}
          <g transform="translate(750 265)">
            {[56, 98, 142].map((r) => (
              <circle key={r} r={r} stroke="#556adc" strokeOpacity="0.18" strokeWidth="1.2" />
            ))}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                rx="14"
                ry="54"
                stroke="#ffffff"
                strokeOpacity="0.9"
                strokeWidth="1.6"
                fill="#556adc"
                fillOpacity="0.06"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="7" fill="#ee7944" fillOpacity="0.75" />
            <circle cx="-68" cy="-42" r="4" fill="#6ea335" fillOpacity="0.7" />
            <circle cx="72" cy="-36" r="4" fill="#556adc" fillOpacity="0.65" />
            <circle cx="14" cy="98" r="4.5" fill="#ee7944" fillOpacity="0.6" />
          </g>
          {/* Milestone dots along curve */}
          {[
            [180, 326, "#556adc"],
            [280, 272, "#556adc"],
            [405, 232, "#6ea335"],
            [525, 232, "#ee7944"],
            [638, 222, "#556adc"],
          ].map(([cx, cy, fill]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={Number(cx)} cy={Number(cy)} r="10" fill={String(fill)} fillOpacity="0.12" />
              <circle cx={Number(cx)} cy={Number(cy)} r="4" fill={String(fill)} fillOpacity="0.8" />
            </g>
          ))}
        </>
      )}

      {variant === "business" && (
        <g transform="translate(480 270)">
          {[112, 56, 0, -56, -112].map((y, idx) => {
            const fills = ["#e8ecf4", "#dce6ff", "#cdd9ff", "#e2f0da", "#fde4d4"];
            const strokes = ["#9aa6bd", "#556adc", "#3333cc", "#6ea335", "#ee7944"];
            return (
              <g key={y} transform={`translate(0 ${y})`}>
                <polygon
                  points="0,-46 210,0 0,46 -210,0"
                  fill={fills[idx]}
                  fillOpacity="0.72"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <polygon
                  points="0,-46 210,0 0,46 -210,0"
                  fill="none"
                  stroke={strokes[idx]}
                  strokeOpacity="0.38"
                  strokeWidth="1.2"
                />
              </g>
            );
          })}
          <line x1="0" y1="-158" x2="0" y2="158" stroke="#556adc" strokeOpacity="0.28" strokeDasharray="4 6" strokeWidth="1.4" />
          <circle cx="0" cy="-112" r="5" fill="#ee7944" fillOpacity="0.85" />
          <circle cx="0" cy="0" r="6" fill="#556adc" fillOpacity="0.85" />
          <circle cx="0" cy="112" r="5" fill="#6ea335" fillOpacity="0.85" />
        </g>
      )}

      {variant === "trends" && (
        <g transform="translate(480 270)">
          <ellipse rx="320" ry="120" stroke="#556adc" strokeOpacity="0.26" strokeWidth="1.4" transform="rotate(-14)" />
          <ellipse rx="250" ry="155" stroke="#ee7944" strokeOpacity="0.28" strokeWidth="1.4" transform="rotate(18)" />
          <ellipse rx="180" ry="82" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="2" transform="rotate(-32)" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              rx="18"
              ry="70"
              fill="#556adc"
              fillOpacity="0.06"
              stroke="#556adc"
              strokeOpacity="0.28"
              strokeWidth="1.2"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="16" fill="#556adc" fillOpacity="0.16" />
          <circle r="6" fill="#3333cc" fillOpacity="0.8" />
          <circle cx="-250" cy="-34" r="11" fill="#ee7944" fillOpacity="0.72" />
          <circle cx="242" cy="-76" r="9" fill="#556adc" fillOpacity="0.65" />
          <circle cx="152" cy="128" r="10" fill="#6ea335" fillOpacity="0.68" />
          <circle cx="-132" cy="118" r="6" fill="#ffffff" stroke="#556adc" strokeOpacity="0.5" strokeWidth="1.5" />
        </g>
      )}

      {variant === "responsible" && (
        <g transform="translate(480 270)">
          {[205, 162, 118, 74].map((r, idx) => (
            <circle
              key={r}
              r={r}
              fill={idx === 2 ? "#6ea335" : "none"}
              fillOpacity="0.05"
              stroke={idx % 2 === 0 ? "#6ea335" : "#556adc"}
              strokeOpacity={0.18 + idx * 0.06}
              strokeWidth="1.4"
            />
          ))}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              rx="28"
              ry="114"
              stroke="#ffffff"
              strokeOpacity="0.92"
              strokeWidth="2"
              fill="none"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="24" fill="#fde4d4" fillOpacity="0.9" stroke="#ee7944" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle r="6" fill="#ee7944" fillOpacity="0.85" />
          <circle cx="0" cy="-162" r="5" fill="#6ea335" fillOpacity="0.8" />
          <circle cx="162" cy="0" r="5" fill="#556adc" fillOpacity="0.7" />
          <circle cx="0" cy="162" r="5" fill="#6ea335" fillOpacity="0.8" />
          <circle cx="-162" cy="0" r="5" fill="#556adc" fillOpacity="0.7" />
        </g>
      )}

      {variant === "about" && (
        <g transform="translate(480 270)">
          <g stroke="#556adc" strokeOpacity="0.12" strokeWidth="1">
            {[-280, -210, -140, -70, 0, 70, 140, 210, 280].map((x) => (
              <line key={`v-${x}`} x1={x} y1="-210" x2={x} y2="210" />
            ))}
            {[-140, -70, 0, 70, 140].map((y) => (
              <line key={`h-${y}`} x1="-320" y1={y} x2="320" y2={y} />
            ))}
          </g>
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <ellipse
              key={deg}
              rx="145"
              ry="48"
              fill={deg === 0 ? "#556adc" : deg === 60 ? "#ee7944" : "#6ea335"}
              fillOpacity="0.06"
              stroke="#ffffff"
              strokeOpacity="0.85"
              strokeWidth="1.8"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="10" fill="#556adc" fillOpacity="0.7" />
        </g>
      )}
    </svg>
  );
}

export function SarvamBannerThumb({
  variant,
  alt,
}: {
  variant: ArtVariant;
  alt: string;
}) {
  return (
    <div className={`relative h-full w-full overflow-hidden ${VARIANT_BG[variant]}`}>
      <div aria-hidden="true" className="grain-overlay absolute inset-0 opacity-70" />
      <BannerSvg variant={variant} label={alt} />
    </div>
  );
}

export function SarvamBannerArt({
  variant,
  alt,
  caption,
  compact = false,
}: SarvamBannerArtProps) {
  return (
    <figure className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 sm:p-2.5">
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] ${
          compact ? "aspect-[21/9]" : "aspect-[16/9]"
        } ${VARIANT_BG[variant]}`}
      >
        <div aria-hidden="true" className="grain-overlay absolute inset-0 opacity-70" />
        <BannerSvg variant={variant} label={alt} />
      </div>
      {caption && (
        <figcaption className="small-note px-3 pb-1 pt-3 text-center text-[var(--fg-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
