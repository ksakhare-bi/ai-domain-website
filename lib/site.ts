import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary();

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = dict.siteName;

interface PageSeoOptions {
  /** Page-specific title (without the " | AI Explained" suffix unless absoluteTitle is set). */
  title: string;
  /** Full absolute title override (used by the home page to avoid repeating the site name). */
  absoluteTitle?: string;
  description: string;
  path: string;
  type?: "website" | "article";
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  type = "website",
}: PageSeoOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const fullTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: "en_US",
      url: canonicalPath,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
