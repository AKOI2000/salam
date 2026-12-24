import AboutHero from "@/app/_sections/AboutHero";
import AboutServices from "@/app/_sections/AboutServices";
import Carousel from "@/app/_components/Carousel";

export const metadata = {
  title: "About",
  description:
    "Learn more about Mo Salam, a motion designer and visual director crafting bold brand films, kinetic identities, and visual stories.",
  openGraph: {
    url: "https://www.moosalam.com/about",
    images: [
      { url: "/Salam.png", width: 1200, height: 630, alt: "Mo Salam portrait" },
    ],
  },
};

function About() {
  return (
    <div className="about-canvas">
      <Carousel /> 
      <AboutHero />
      <AboutServices />
    </div>
  );
}

export default About;
