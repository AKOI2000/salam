import Image from "next/image";

function Carousel() {
  return (
    <div className="carousel-wrapper">
     <div className="carousel-track">
       <div className="carousel-inner">
        {CAROUSEL_IMAGES.map((img) => (
          <div className="carousel-card" key={img.id}>
            <Image
              className="carousel-img"
              src={img.imageSrc}
              alt={img.caption}
              width={1600}
              height={900}
            />
            <p>{img.caption}</p>
          </div>
        ))}
      </div>

      <div className="carousel-inner">
        {CAROUSEL_IMAGES.map((img) => (
          <div aria-hidden className="carousel-card" key={img.id}>
            <Image
              className="carousel-img"
              src={img.imageSrc}
              alt={img.caption}
              width={1600}
              height={900}
            />
            <p>{img.caption}</p>
          </div>
        ))}
      </div>
     </div>
    </div>
  );
}

export default Carousel;

const CAROUSEL_IMAGES = [
  { id: 1, imageSrc: "/about/3-wise-men.jpeg", caption: "3 wise men" },
  { id: 2, imageSrc: "/about/Ademiiiii.jpeg", caption: "Ademiiiii" },
  {
    id: 3,
    imageSrc: "/about/All-I-do-is-win.jpeg",
    caption: "All I do is win",
  },
  { id: 4, imageSrc: "/about/Brazil-Shirt.jpeg", caption: "Brazil Shirt" },
  { id: 5, imageSrc: "/about/Childhood.jpeg", caption: "Childhood" },
  { id: 6, imageSrc: "/about/Cooking.jpeg", caption: "Cooking" },
  { id: 7, imageSrc: "/about/Fake-life.jpeg", caption: "Fake life" },
  { id: 8, imageSrc: "/about/Gym bro.jpeg", caption: "Gym bro" },
  {
    id: 9,
    imageSrc: "/about/Looking-at-the-horizon.jpeg",
    caption: "Looking at the horizon",
  },
  {
    id: 10,
    imageSrc: "/about/Love-them-to-the-moon-and-back.jpeg",
    caption: "Love them to the moon and back",
  },
  { id: 11, imageSrc: "/about/Me-being-me.jpeg", caption: "Me being me" },
  { id: 12, imageSrc: "/about/Me-Pouting.jpeg", caption: "Me Pouting" },
  { id: 13, imageSrc: "/about/Millenial-ways.jpeg", caption: "Millenial ways" },
  {
    id: 14,
    imageSrc: "/about/My-baby-took-me-out.jpeg",
    caption: "My baby took me out",
  },
  { id: 15, imageSrc: "/about/My-baby.jpeg", caption: "My baby" },
  { id: 16, imageSrc: "/about/My-Home-town.jpeg", caption: "My Home town" },
  { id: 17, imageSrc: "/about/Okan-lomo.jpeg", caption: "Okan lomo" },
  { id: 18, imageSrc: "/about/Olumo Rock.jpeg", caption: "Olumo Rock" },
  {
    id: 19,
    imageSrc: "/about/On top of the world.jpeg",
    caption: "On top of the world",
  },
  {
    id: 20,
    imageSrc: "/about/The Calm before the Storm.jpeg",
    caption: "The Calm before the Storm",
  },
];
