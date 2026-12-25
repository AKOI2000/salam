// app/layout.js
import localFont from "next/font/local";
import "@/app/globals.css";
import "@/app/index.css";
import { ViewTransitions } from "next-view-transitions";
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  buildRootGraph,
  serializeJsonLd,
} from "@/app/_lib/seo";

const monumentGrotesk = localFont({
  variable: "--font-monument-grotesk",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
  src: [
    {
      path: "../fonts/MonumentGrotesk-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/MonumentGrotesk-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/MonumentGrotesk-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/MonumentGrotesk-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/MonumentGrotesk-MediumItalic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../fonts/MonumentGrotesk-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
});

const monumentMono = localFont({
  variable: "--font-monument-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
  src: [
    {
      path: "../fonts/MonumentGrotesk-Mono.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/MonumentGrotesk-SemiMono.woff2",
      weight: "500",
      style: "normal",
    },
  ],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mo Salam — Motion Designer & Visual Director",
    template: "%s | Mo Salam",
  },
  description:
    "Portfolio of Mo Salam (Mohammed Abdulsalam), a Lagos-based motion designer and visual director crafting brand films, kinetic identities, 3D visuals, and launch campaigns for Visa, Coca-Cola, Hennessy, Airtel, GTCO, and Lush.",
  applicationName: "Mo Salam",
  authors: [{ name: "Mohammed Abdulsalam (Mo Salam)", url: SITE_URL }],
  creator: "Mohammed Abdulsalam (Mo Salam)",
  publisher: "Mo Salam",
  keywords: [
    "Mo Salam",
    "Mohammed Abdulsalam",
    "Motion Designer Lagos",
    "Motion Designer Nigeria",
    "Visual Director",
    "Brand Animation",
    "Kinetic Typography",
    "Explainer Videos",
    "3D Motion Graphics",
    "After Effects Motion Designer",
    "Creative Direction",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    siteName: "Mo Salam",
    type: "website",
    locale: "en_US",
    title: "Mo Salam — Motion Designer & Visual Director",
    description:
      "Lagos-based motion designer and visual director creating brand films, kinetic identities, and launch visuals for Visa, Airtel, Lush, and ambitious teams worldwide.",
    url: SITE_URL,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@mo_abdulsalam1",
    title: "Mo Salam — Motion Designer & Visual Director",
    description:
      "Brand films, kinetic identities, and launch visuals by Mo Salam (Mohammed Abdulsalam) — Lagos, Nigeria & worldwide.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const rootGraph = buildRootGraph();

  return (
    <html
      lang="en"
      className={`${monumentGrotesk.variable} ${monumentMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <meta
          name="google-site-verification"
          content="RKvnBxKGROf5oLtHyvyie-KgqNww05sodY3Z7d7zQ7w"
        />
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(rootGraph) }}
        />
      </head>
      <body>
        <ViewTransitions>{children}</ViewTransitions>
      </body>
    </html>
  );
}
