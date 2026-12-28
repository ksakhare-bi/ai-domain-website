export function SparkleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C13.4 8.2 15.8 10.6 22 12C15.8 13.4 13.4 15.8 12 22C10.6 15.8 8.2 13.4 2 12C8.2 10.6 10.6 8.2 12 2Z" />
    </svg>
  );
}

export function LogoMark({ name }: { name: string }) {
  const lower = name.toLowerCase();
  return (
    <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-sans text-[19px] font-semibold tracking-[-0.03em] text-[var(--fg)] sm:text-[20px]">
      <SparkleIcon className="h-4 w-4 shrink-0 text-[var(--primary)]" />
      <span>{lower}</span>
    </span>
  );
}
