import Image from "next/image";

function CaseStudyHero({ project }) {
  const { coverImage, thumbnail, title } = project;
  const heroImage = coverImage || thumbnail;

  return (
    <div className="case-study_hero case-study">
      <div className="bg-overlay"></div>
      {heroImage && (
        <Image
          src={heroImage}
          alt={`Salam for ${title}`}
          width={1600}
          height={900}
        />
      )}

      <div className="case-study_hero-text-box"></div>
    </div>
  );
}

export default CaseStudyHero;
