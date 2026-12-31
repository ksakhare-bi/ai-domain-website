import { SITE_NAME, SITE_URL } from "@/lib/site";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

interface BreadcrumbJsonLdProps {
  name: string;
  path: string;
}

export function BreadcrumbJsonLd({ name, path }: BreadcrumbJsonLdProps) {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name,
            item: `${SITE_URL}${cleanPath}`,
          },
        ],
      }}
    />
  );
}
