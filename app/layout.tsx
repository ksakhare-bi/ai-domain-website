import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Newsreader } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { getDictionary } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "500", "600"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

const dict = getDictionary();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${dict.siteName}: Beginner's Guide to How AI Works`,
    template: `%s | ${dict.siteName}`,
  },
  description: dict.promise,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    title: `${dict.siteName}: Beginner's Guide to How AI Works`,
    description: dict.promise,
  },
  twitter: {
    card: "summary_large_image",
    title: `${dict.siteName}: Beginner's Guide to How AI Works`,
    description: dict.promise,
  },
};

// Default to Sarvam-inspired light canvas; respect saved preference or toggle.
const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('ai-explained-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={dict.locale}
      className={`${newsreader.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
            description: dict.promise,
            inLanguage: dict.locale,
          }}
        />
        <a href="#main-content" className="skip-link">
          {dict.skipToContent}
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main-content" className="w-full">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
