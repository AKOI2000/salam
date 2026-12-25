import WorksHero from "@/app/_sections/WorksHero";
import { getPublishedProjects } from "@/app/_lib/projectsAPI";
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  buildPortfolioGraph,
  serializeJsonLd,
} from "@/app/_lib/seo";

export const metadata = {
  title: "Work",
  description:
    "Explore selected motion design films, brand explainers, 3D visuals, and commercial campaigns by Mo Salam for Visa, Lush, Airtel, Argentil, and The Hook.",
  alternates: {
    canonical: `${SITE_URL}/portfolio`,
  },
  openGraph: {
    url: `${SITE_URL}/portfolio`,
    title: "Selected Motion Design Works | Mo Salam",
    description:
      "Case studies and brand films directed by Mo Salam (Mohammed Abdulsalam).",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Motion Design Works | Mo Salam",
    description:
      "Case studies and brand films directed by Mo Salam (Mohammed Abdulsalam).",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

async function PortfolioPage() {
  let projects = [];
  try {
    projects = await getPublishedProjects();
  } catch {
    projects = [];
  }

  const portfolioGraph = buildPortfolioGraph(projects);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(portfolioGraph) }}
      />
      <WorksHero />
    </>
  );
}

export default PortfolioPage;
