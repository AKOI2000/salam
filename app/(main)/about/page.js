import AboutHero from "@/app/_sections/AboutHero";
import AboutServices from "@/app/_sections/AboutServices";
import Carousel from "@/app/_components/Carousel";
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  buildAboutGraph,
  serializeJsonLd,
} from "@/app/_lib/seo";

export const metadata = {
  title: "About",
  description:
    "Meet Mo Salam (Mohammed Abdulsalam), a Lagos-based motion designer and visual director with 6+ years crafting brand films, explainers, 3D visuals, and kinetic identity systems for global brands.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    url: `${SITE_URL}/about`,
    title: "About Mo Salam — Motion Designer & Visual Director",
    description:
      "Story, creative gallery, and motion design services by Mohammed Abdulsalam (Mo Salam) — Lagos, Nigeria & worldwide.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Mo Salam — Motion Designer & Visual Director",
    description:
      "Story, creative gallery, and motion design services by Mohammed Abdulsalam (Mo Salam) — Lagos, Nigeria & worldwide.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

function About() {
  const aboutGraph = buildAboutGraph();

  return (
    <div className="about-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutGraph) }}
      />
      <Carousel />
      <AboutHero />
      <AboutServices />
    </div>
  );
}

export default About;
