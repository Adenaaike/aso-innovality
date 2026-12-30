import type { Metadata } from "next";
import Link from "next/link";
import { ThemeProvider } from "next-themes";
import { PageSymbol } from "@/components/PageSymbol";
import { bricolage, inter } from "@/lib/fonts";
import { SiteFooter } from "@/components/SiteFooter";
import { Nav } from "@/components/Nav";
import { WhatsAppButton } from "@/components/home/WhatsAppButton";
import { IntroSplash } from "@/components/IntroSplash";
import { RemixButton } from "@/components/remix/RemixButton";
import { LazyExtras } from "@/components/LazyExtras";
import { ChristmasSky } from "@/components/christmas/Christmas";

// Runs before the page appears: skip the intro if already seen this visit, on admin pages, or with reduced motion
// Cloudflare Web Analytics (cookie-free). Only loads on the live site, when the token is set in Netlify.
const CF_TOKEN = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;
const INTRO_SCRIPT = `(function(){try{var d=document.documentElement;var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(r||location.pathname.indexOf('/admin')===0||sessionStorage.getItem('aso-intro-seen')){d.dataset.introSeen='1';}}catch(e){document.documentElement.dataset.introSeen='1';}})();`;
import { site } from "@/lib/site";
import { PRACTICES } from "@/lib/practices";
import "./globals.css";
import "./glass.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ASO INNOVALITY | Branding, Web Design & AI Automation",
    template: "%s | ASO INNOVALITY",
  },
  description: "A creative-tech studio helping businesses and organisations build distinctive brands, powerful digital experiences and smarter business solutions through design, websites and AI automation.",
  keywords: [
    "Adenaike Sodiq Olusegun", "ASO Innovality", "Graphic Designer in Nigeria", "Brand Identity Designer",
    "Logo Designer Lagos", "Carousel Designer", "Website Designer Lagos", "SEO Nigeria",
    "AI Automation Nigeria", "WhatsApp Automation", "Creative Studio Lagos",
  ],
  openGraph: { type: "website", siteName: "ASO Innovality", locale: "en_NG" },
  twitter: { card: "summary_large_image" },
};

// Structured data: tells search engines and AI systems who you are and what the studio offers.
// The person and the studio are linked to each other by their "@id".
const STUDIO_ID = `${site.url}/#studio`;
const PERSON_ID = `${site.url}/#person`;

const personLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: site.name,
  alternateName: ["ASO", "ASO Innovality"],
  jobTitle: "Creative Designer & Founder",
  url: site.url,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  worksFor: { "@id": STUDIO_ID },
  knowsAbout: [
    "Brand identity design", "Logo design", "Graphic design", "Carousel design", "Photo manipulation",
    "Packaging design", "Website design", "Web development", "Search engine optimisation", "Workflow automation",
  ],
  sameAs: [site.instagram, site.pinterest],
};

// The studio as a business. No prices, so nothing here needs updating when prices change.
const studioServices = [
  "Brand identity and strategy",
  "Graphic design and advertising",
  "Campaign and event art direction",
  "Photo manipulation and editorial compositing",
  "Packaging and print design",
  "Carousel and social content design",
  "Website design and development",
  "Search engine optimisation",
  "AI and workflow automation",
];

const studioLd = {
  "@type": "ProfessionalService",
  "@id": STUDIO_ID,
  name: "ASO Innovality",
  alternateName: "ASO INNOVALITY",
  slogan: "Ideas. Identity. Innovation.",
  description: "A creative-tech studio helping businesses and organisations build distinctive brands, powerful digital experiences and smarter business solutions through design, websites and AI automation.",
  url: site.url,
  email: site.email,
  founder: { "@id": PERSON_ID },
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  areaServed: [
    { "@type": "Country", name: "Nigeria" },
    "Worldwide",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Design, web and AI services",
    itemListElement: studioServices.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
  sameAs: [site.instagram, site.pinterest],
};

const siteLd = { "@context": "https://schema.org", "@graph": [studioLd, personLd] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${bricolage.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-royal focus:px-4 focus:py-2 focus:text-white">
            Skip to content
          </a>
          <IntroSplash />
          <Nav />
          <main id="main" className="relative isolate"><PageSymbol />{children}</main>
          <SiteFooter />
          <WhatsAppButton />
          <LazyExtras />
          <ChristmasSky />
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }} />
        {CF_TOKEN && process.env.NODE_ENV === "production" && (
          <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: CF_TOKEN })} />
        )}
      </body>
    </html>
  );
}