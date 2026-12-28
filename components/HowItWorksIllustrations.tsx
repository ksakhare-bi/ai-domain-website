export function StepIllustration({
  stepId,
  alt,
}: {
  stepId: string;
  alt: string;
}) {
  const titleId = `step-svg-title-${stepId}`;

  return (
    <div className="showcase-glow flex aspect-[16/10] w-full items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
      <svg
        role="img"
        aria-labelledby={titleId}
        viewBox="0 0 320 200"
        className="h-full w-full max-w-[300px]"
        fill="none"
      >
        <title id={titleId}>{alt}</title>

        {stepId === "data" && (
          <>
            <rect x="18" y="32" width="68" height="36" rx="10" fill="var(--surface)" stroke="var(--primary-border)" strokeWidth="1.5" />
            <rect x="28" y="44" width="46" height="5" rx="2.5" fill="var(--primary-bright)" opacity="0.65" />
            <rect x="28" y="54" width="30" height="4" rx="2" fill="var(--border-strong)" />

            <rect x="18" y="82" width="68" height="36" rx="10" fill="var(--surface)" stroke="var(--caution-border)" strokeWidth="1.5" />
            <circle cx="38" cy="100" r="7" fill="var(--highlight-solid)" stroke="var(--highlight-border)" strokeWidth="1" />
            <path d="M52 106 L62 93 L72 106 Z" fill="var(--caution-soft)" stroke="var(--caution)" strokeWidth="1" />

            <rect x="18" y="132" width="68" height="36" rx="10" fill="var(--surface)" stroke="var(--success-border)" strokeWidth="1.5" />
            <rect x="29" y="146" width="10" height="12" rx="2" fill="var(--success-soft)" stroke="var(--success)" strokeWidth="1" />
            <rect x="45" y="140" width="10" height="18" rx="2" fill="var(--success)" opacity="0.7" />
            <rect x="61" y="148" width="10" height="10" rx="2" fill="var(--primary-border)" />

            <path d="M92 50 H140 L166 88" stroke="var(--primary-bright)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M92 100 H164" stroke="var(--caution)" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
            <path d="M92 150 H140 L166 112" stroke="var(--success)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />

            <rect x="176" y="64" width="124" height="72" rx="14" fill="var(--primary-soft)" stroke="var(--primary-border)" strokeWidth="1.8" />
            <text x="238" y="96" textAnchor="middle" fill="var(--fg)" fontSize="14" fontWeight="600">
              AI learns
            </text>
            <text x="238" y="115" textAnchor="middle" fill="var(--fg-muted)" fontSize="11">
              from many examples
            </text>
          </>
        )}

        {stepId === "training" && (
          <>
            <rect x="26" y="40" width="92" height="44" rx="12" fill="var(--surface)" stroke="var(--primary-border)" strokeWidth="1.6" />
            <text x="72" y="67" textAnchor="middle" fill="var(--fg)" fontSize="13" fontWeight="600">
              1. Guess
            </text>

            <rect x="200" y="40" width="98" height="44" rx="12" fill="var(--surface)" stroke="var(--caution-border)" strokeWidth="1.6" />
            <text x="249" y="67" textAnchor="middle" fill="var(--fg)" fontSize="13" fontWeight="600">
              2. Check error
            </text>

            <rect x="110" y="128" width="100" height="44" rx="12" fill="var(--highlight-solid)" stroke="var(--highlight-border)" strokeWidth="1.4" />
            <text x="160" y="155" textAnchor="middle" fill="var(--highlight-text)" fontSize="13" fontWeight="600">
              3. Adjust
            </text>

            <path d="M126 62 H190" stroke="var(--primary-bright)" strokeWidth="2" strokeLinecap="round" />
            <path d="M184 56 L192 62 L184 68" stroke="var(--primary-bright)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

            <path d="M249 92 V120 L216 144" stroke="var(--caution)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
            <path d="M224 145 L214 146 L218 136" stroke="var(--caution)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />

            <path d="M104 144 L72 120 V93" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M66 100 L72 91 L78 100" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {stepId === "tokens" && (
          <>
            <rect x="34" y="34" width="252" height="42" rx="12" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
            <text x="160" y="60" textAnchor="middle" fill="var(--fg)" fontSize="14" fontWeight="600">
              “unbelievable!”
            </text>

            <path d="M160 82 V108" stroke="var(--primary-bright)" strokeWidth="2" strokeLinecap="round" />
            <path d="M154 102 L160 110 L166 102" stroke="var(--primary-bright)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="30" y="124" width="54" height="40" rx="9" fill="var(--highlight-solid)" stroke="var(--highlight-border)" strokeWidth="1.4" />
            <text x="57" y="149" textAnchor="middle" fill="var(--highlight-text)" fontSize="13" fontWeight="600">un</text>

            <rect x="94" y="124" width="84" height="40" rx="9" fill="var(--highlight-solid)" stroke="var(--highlight-border)" strokeWidth="1.4" />
            <text x="136" y="149" textAnchor="middle" fill="var(--highlight-text)" fontSize="13" fontWeight="600">believ</text>

            <rect x="188" y="124" width="66" height="40" rx="9" fill="var(--highlight-solid)" stroke="var(--highlight-border)" strokeWidth="1.4" />
            <text x="221" y="149" textAnchor="middle" fill="var(--highlight-text)" fontSize="13" fontWeight="600">able</text>

            <rect x="264" y="124" width="32" height="40" rx="9" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />
            <text x="280" y="149" textAnchor="middle" fill="var(--fg-muted)" fontSize="14" fontWeight="600">!</text>
          </>
        )}

        {stepId === "prediction" && (
          <>
            <rect x="18" y="80" width="98" height="40" rx="12" fill="var(--surface)" stroke="var(--primary-border)" strokeWidth="1.6" />
            <text x="67" y="105" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="600">
              “The sky is…”
            </text>

            <path d="M122 100 H148" stroke="var(--primary-bright)" strokeWidth="2" strokeLinecap="round" />
            <path d="M142 94 L149 100 L142 106" stroke="var(--primary-bright)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="160" y="38" width="140" height="32" rx="9" fill="var(--highlight-solid)" stroke="var(--highlight-border)" strokeWidth="1.2" />
            <text x="174" y="59" fill="var(--highlight-text)" fontSize="12" fontWeight="600">blue</text>
            <text x="288" y="59" textAnchor="end" fill="var(--highlight-text)" fontSize="11" fontWeight="600">likely</text>

            <rect x="160" y="84" width="140" height="32" rx="9" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
            <rect x="160" y="84" width="52" height="32" rx="9" fill="var(--primary-border)" opacity="0.55" />
            <text x="174" y="105" fill="var(--fg)" fontSize="12" fontWeight="500">bright</text>

            <rect x="160" y="130" width="140" height="32" rx="9" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
            <rect x="160" y="130" width="26" height="32" rx="9" fill="var(--chart-muted)" opacity="0.7" />
            <text x="174" y="151" fill="var(--fg-muted)" fontSize="12">quiet</text>
          </>
        )}

        {stepId === "checking" && (
          <>
            <rect x="24" y="52" width="150" height="74" rx="14" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
            <path d="M56 126 L44 146 L76 126" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.6" strokeLinejoin="round" />
            <rect x="44" y="75" width="106" height="7" rx="3.5" fill="var(--chart-muted)" />
            <rect x="44" y="91" width="84" height="7" rx="3.5" fill="var(--chart-muted)" />
            <rect x="44" y="107" width="60" height="7" rx="3.5" fill="var(--highlight-solid)" stroke="var(--highlight-border)" strokeWidth="0.8" />

            <circle cx="226" cy="94" r="36" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="2.5" />
            <line x1="252" y1="120" x2="282" y2="150" stroke="var(--fg-secondary)" strokeWidth="6" strokeLinecap="round" />
            <path d="M212 94 L222 104 L242 84" stroke="var(--success)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
    </div>
  );
}

export function NestedAIDiagram() {
  return (
    <figure className="sarvam-card p-3 sm:p-5">
      <div className="showcase-glow rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] p-5 sm:p-8">
        <div className="mx-auto max-w-2xl">
          <svg
            role="img"
            aria-labelledby="nested-ai-title nested-ai-desc"
            viewBox="0 0 640 360"
            className="h-auto w-full"
            fill="none"
          >
            <title id="nested-ai-title">
              How AI, machine learning, deep learning and generative AI fit inside each other
            </title>
            <desc id="nested-ai-desc">
              Four nested rounded boxes: the outer box is AI, inside it is Machine learning,
              inside that is Deep learning, and at the centre is Generative AI.
            </desc>

            <rect x="16" y="16" width="608" height="328" rx="28" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="48" y="54" fill="var(--fg)" fontSize="20" fontWeight="600">AI</text>
            <text x="48" y="75" fill="var(--fg-muted)" fontSize="13">Broad field: machines doing tasks that normally need human judgement</text>

            <rect x="48" y="96" width="544" height="226" rx="24" fill="var(--primary-soft)" stroke="var(--primary-border)" strokeWidth="1.5" />
            <text x="80" y="132" fill="var(--fg)" fontSize="18" fontWeight="600">Machine learning</text>
            <text x="80" y="153" fill="var(--fg-muted)" fontSize="13">Learns patterns from examples instead of only fixed rules</text>

            <rect x="80" y="174" width="480" height="126" rx="20" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1.5" />
            <text x="112" y="208" fill="var(--fg)" fontSize="17" fontWeight="600">Deep learning</text>
            <text x="112" y="229" fill="var(--fg-muted)" fontSize="13">Many stacked layers spotting complex patterns</text>

            <rect x="112" y="246" width="416" height="40" rx="12" fill="var(--highlight-solid)" stroke="var(--highlight-border)" strokeWidth="1.4" />
            <text x="320" y="271" textAnchor="middle" fill="var(--highlight-text)" fontSize="14" fontWeight="600">
              Generative AI — creates text, images, audio &amp; video
            </text>
          </svg>
        </div>
      </div>
      <figcaption className="small-note mt-3 text-center text-[var(--fg-muted)]">
        AI contains machine learning, which contains deep learning, which powers generative AI.
      </figcaption>
    </figure>
  );
}
