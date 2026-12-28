import enContent from "@/content/site.json";

export type SupportedLocale = "en";

export const DEFAULT_LOCALE: SupportedLocale = "en";

/**
 * Planned locales such as Hindi ("hi") can be registered here with a matching
 * JSON file under content/ (for example, content/site.hi.json) without
 * rewriting page layouts.
 */
const dictionaries = {
  en: enContent,
} as const;

export type SiteDictionary = typeof enContent;

export function getDictionary(locale: SupportedLocale = DEFAULT_LOCALE): SiteDictionary {
  return dictionaries[locale];
}
