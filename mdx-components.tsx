import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => <h2 className="section-heading mb-4">{children}</h2>,
    p: ({ children }) => (
      <p className="reading-col mb-4 text-[16px] leading-7 text-[var(--fg-muted)] sm:text-[18px]">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="reading-col mb-4 list-disc space-y-2 pl-5 text-[16px] leading-7 text-[var(--fg-muted)] sm:text-[18px]">
        {children}
      </ul>
    ),
    strong: ({ children }) => (
      <strong className="font-bold text-[var(--fg)]">{children}</strong>
    ),
    ...components,
  };
}
