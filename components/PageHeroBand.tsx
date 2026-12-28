interface PageHeroBandProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
  tint?: "lavender" | "saffron" | "sage";
}

const TINT_CLASS = {
  lavender:
    "bg-[radial-gradient(ellipse_75%_60%_at_50%_-10%,rgba(169,186,255,0.34)_0%,transparent_68%),radial-gradient(ellipse_60%_45%_at_80%_20%,rgba(255,190,145,0.22)_0%,transparent_65%)]",
  saffron:
    "bg-[radial-gradient(ellipse_75%_60%_at_50%_-10%,rgba(255,176,120,0.34)_0%,transparent_68%),radial-gradient(ellipse_60%_45%_at_20%_25%,rgba(169,186,255,0.24)_0%,transparent_65%)]",
  sage:
    "bg-[radial-gradient(ellipse_75%_60%_at_50%_-10%,rgba(179,219,153,0.34)_0%,transparent_68%),radial-gradient(ellipse_60%_45%_at_80%_25%,rgba(169,186,255,0.22)_0%,transparent_65%)]",
};

export function PageHeroBand({
  eyebrow,
  title,
  description,
  children,
  tint = "lavender",
}: PageHeroBandProps) {
  return (
    <section
      className={`w-full px-4 pb-10 pt-12 sm:px-6 sm:pb-14 sm:pt-16 lg:px-8 ${TINT_CLASS[tint]}`}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[var(--primary-deep)]/25 sm:w-12"
          />
          <span className="text-[14px] font-normal tracking-[0.025em] text-[var(--primary-deep)] sm:text-[15px]">
            {eyebrow}
          </span>
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[var(--primary-deep)]/25 sm:w-12"
          />
        </div>

        <h1 className="page-heading mt-4 max-w-[18ch]">{title}</h1>

        <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.75] text-[var(--fg-secondary)] sm:text-[18px]">
          {description}
        </p>

        {children && <div className="mt-8 w-full max-w-5xl text-left">{children}</div>}
      </div>
    </section>
  );
}
