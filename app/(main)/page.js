import Hero from "../_sections/Hero";
import SelectedWorks from "../_sections/SelectedWorks";
import AboutSection from "../_sections/AboutSection";
import Testimonial from "../_sections/Testimonial";
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  buildHomeReviewsGraph,
  serializeJsonLd,
} from "@/app/_lib/seo";

export const metadata = {
  title: {
    absolute: "Mo Salam — Motion Designer & Visual Director",
  },
  description:
    "I direct brand films, kinetic identities, and launch visuals for Visa, Coca-Cola, Hennessy, Airtel, Lush, and ambitious teams worldwide. Based in Lagos, Nigeria.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    url: SITE_URL,
    title: "Mo Salam — Motion Designer & Visual Director",
    description:
      "Brand films, kinetic identities, and launch visuals crafted by Mo Salam (Mohammed Abdulsalam) in Lagos, Nigeria for brands worldwide.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mo Salam — Motion Designer & Visual Director",
    description:
      "Brand films, kinetic identities, and launch visuals crafted by Mo Salam (Mohammed Abdulsalam) in Lagos, Nigeria for brands worldwide.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function Home() {
  const reviewsGraph = buildHomeReviewsGraph();

  return (
    <div className="home-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(reviewsGraph) }}
      />
      <Hero />
      <SelectedWorks />
      <AboutSection />
      <Testimonial />
    </div>
  );
}
