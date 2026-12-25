// Central SEO + GEO (Generative Engine Optimization) JSON-LD Schema Builders
import {
  getCloudinaryVideoPoster,
  getOptimizedCloudinaryImage,
  getOptimizedCloudinaryVideo,
} from "./cloudinaryMedia";

export const SITE_URL = "https://www.moosalam.com";
export const CONTACT_EMAIL = "abdulsalammohammed676@gmail.com";
export const CONTACT_PHONE = "+2348162074132";

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: "Mo Salam (Mohammed Abdulsalam) — Motion Designer & Visual Director",
};

export const PERSON_ID = `${SITE_URL}/#person`;
export const SERVICE_ID = `${SITE_URL}/#service`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SOCIAL_PROFILES = [
  "https://www.instagram.com/og.salam/",
  "https://x.com/mo_abdulsalam1",
  "https://www.linkedin.com/in/abdulsalam-mohammed-06084a174/",
  "https://www.behance.net/abdulsamohamme2",
];

/**
 * Safely serializes JSON-LD so `<` cannot prematurely close a `<script>` tag.
 */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Root Knowledge Graph linking WebSite, Person (Mohammed Abdulsalam / Mo Salam),
 * and ProfessionalService for Google Search & LLM entity resolution.
 */
export function buildRootGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "Mo Salam — Motion Designer & Visual Director",
        alternateName: ["Mo Salam", "Mohammed Abdulsalam"],
        description:
          "Portfolio of Mo Salam (Mohammed Abdulsalam), a Lagos-based motion designer and visual director crafting brand films, kinetic identities, 3D visuals, and launch campaigns worldwide.",
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Mohammed Abdulsalam",
        alternateName: ["Mo Salam", "Salam"],
        url: SITE_URL,
        image: `${SITE_URL}/Salam.png`,
        jobTitle: "Motion Designer & Visual Director",
        description:
          "Lagos-based motion designer and visual director with 6+ years of experience crafting brand films, 60-second explainers, kinetic identity systems, and 3D motion graphics for brands including Visa, Coca-Cola, Hennessy, Airtel, GTCO, and Lush.",
        email: `mailto:${CONTACT_EMAIL}`,
        telephone: CONTACT_PHONE,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressRegion: "Lagos State",
          addressCountry: "NG",
        },
        knowsAbout: [
          "Motion Design",
          "Brand Animation",
          "Kinetic Typography",
          "3D Motion Graphics",
          "Explainer Videos",
          "Creative Direction",
          "Broadcast Design",
          "Adobe After Effects",
          "Cinema 4D",
          "Adobe Premiere Pro",
          "Adobe Illustrator",
          "Adobe Photoshop",
        ],
        sameAs: SOCIAL_PROFILES,
      },
      {
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: "Mo Salam Motion Design",
        url: SITE_URL,
        image: `${SITE_URL}/Salam.png`,
        logo: `${SITE_URL}/MO%20SALAM-02.png`,
        description:
          "Commercial motion design, brand animation, 3D product reveals, and creative direction for global brands, startups, and advertising agencies.",
        email: `mailto:${CONTACT_EMAIL}`,
        telephone: CONTACT_PHONE,
        founder: { "@id": PERSON_ID },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressRegion: "Lagos State",
          addressCountry: "NG",
        },
        areaServed: [
          { "@type": "City", name: "Lagos" },
          { "@type": "Country", name: "Nigeria" },
          { "@type": "Continent", name: "Africa" },
          { "@type": "Place", name: "Worldwide" },
        ],
        sameAs: SOCIAL_PROFILES,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Motion Design Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Motion Design",
                description:
                  "Commercial brand films, 60-second product explainers, kinetic typography, and social launch cutdowns.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Brand Animation",
                description:
                  "Logo stings, modular motion guidelines, broadcast toolkits, and UI micro-motion systems.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "3D & Visual Systems",
                description:
                  "Sculptural 3D product reveals, title sequences, stylized loops, and campaign visuals.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Creative Direction",
                description:
                  "Narrative treatments, storyboards, styleframes, edit supervision, and multi-format campaign rollout.",
              },
            },
          ],
        },
      },
    ],
  };
}

export function buildHomeReviewsGraph() {
  const reviews = [
    {
      author: "Matin",
      org: "Imatinations",
      body: "Mo Salam is an exceptional Motion Designer who is incredibly diligent in his work. He consistently delivers outstanding quality within remarkably short turnaround times.",
    },
    {
      author: "Miracle",
      org: "The Hook Creative Agency",
      body: "In my experience at a 360 advertising agency, Salam is at the very top of my list. He has an incredible ability to manage multiple brands under tight deadlines without ever compromising on craft.",
    },
    {
      author: "Asiwaju",
      org: "GTCO",
      body: "He clearly brings to life your ideas regardless of how vague you present them to him. That extra mile he goes to clearly communicate in visuals trumps everything else for me.",
    },
    {
      author: "Inomakora",
      org: "So&U",
      body: "I really enjoyed working with Salam. He is a creative person who loves and understands his craft.",
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": reviews.map((rev) => ({
      "@type": "Review",
      itemReviewed: { "@id": SERVICE_ID },
      author: {
        "@type": "Person",
        name: rev.author,
        worksFor: { "@type": "Organization", name: rev.org },
      },
      reviewBody: rev.body,
    })),
  };
}

export function buildAboutGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        url: `${SITE_URL}/about`,
        name: "About Mo Salam — Motion Designer & Visual Director",
        mainEntity: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: `${SITE_URL}/about`,
          },
        ],
      },
    ],
  };
}

export function buildPortfolioGraph(projects = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url: `${SITE_URL}/portfolio`,
        name: "Selected Motion Design Works — Mo Salam",
        description:
          "Archive of motion design films, brand explainers, and visual direction case studies by Mo Salam.",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: `${SITE_URL}/portfolio/${project.slug}`,
            name: project.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${SITE_URL}/portfolio`,
          },
        ],
      },
    ],
  };
}

export function buildCaseStudyGraph(project) {
  const pageUrl = `${SITE_URL}/portfolio/${project.slug}`;
  const cover = getOptimizedCloudinaryImage(
    project.coverImage || project.thumbnail || `${SITE_URL}/Salam.png`,
    { width: 1200 }
  );
  const datePublished = project.createdAt
    ? new Date(project.createdAt).toISOString()
    : undefined;
  const dateModified = project.updatedAt
    ? new Date(project.updatedAt).toISOString()
    : datePublished;

  const videoBlocks = (project.blocks || []).filter(
    (b) => b.type === "video" && b.content?.url
  );
  const videoSources = videoBlocks.length
    ? videoBlocks.map((b, i) => ({
        url: getOptimizedCloudinaryVideo(b.content.url, { tier: "showcase" }),
        poster:
          b.content.poster ||
          getCloudinaryVideoPoster(b.content.url, { width: 1200 }) ||
          cover,
        caption: b.content.caption || `${project.title} — Reel ${i + 1}`,
      }))
    : project.previewVideoUrl
      ? [
          {
            url: getOptimizedCloudinaryVideo(project.previewVideoUrl, {
              tier: "showcase",
            }),
            poster:
              getCloudinaryVideoPoster(project.previewVideoUrl, {
                width: 1200,
              }) || cover,
            caption: `${project.title} — Motion Preview`,
          },
        ]
      : [];

  const videoObjects = videoSources.map((vid) => ({
    "@type": "VideoObject",
    name: vid.caption,
    description:
      project.excerpt || `Motion design showcase for ${project.title} by Mo Salam.`,
    thumbnailUrl: vid.poster,
    contentUrl: vid.url,
    uploadDate: datePublished || new Date().toISOString(),
    creator: { "@id": PERSON_ID },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        url: pageUrl,
        name: project.title,
        headline: project.title,
        description:
          project.excerpt ||
          `Motion design and visual direction case study for ${project.title} by Mo Salam.`,
        image: cover,
        creator: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
        ...(datePublished ? { datePublished } : {}),
        ...(dateModified ? { dateModified } : {}),
        ...(project.metadata?.deliverables?.length
          ? { keywords: project.metadata.deliverables.join(", ") }
          : {}),
        ...(project.metadata?.client
          ? {
              about: {
                "@type": "Organization",
                name: project.metadata.client,
              },
            }
          : {}),
      },
      ...videoObjects,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${SITE_URL}/portfolio`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
