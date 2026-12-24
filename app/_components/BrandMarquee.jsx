"use client";

import Image from "next/image";

const BRANDS = [
  { name: "Visa", src: "/visa.png", invert: true },
  { name: "Coca-Cola", src: "/cocacola.png", invert: true },
  { name: "Hennessy", src: "/Hennessy.png", invert: true },
  { name: "Smirnoff", src: "/smirnoff.png", invert: true },
  { name: "GTCO", src: "/gtco.png", invert: false },
  { name: "Fidelity", src: "/fidelity.png", invert: false },
  { name: "Indomie", src: "/indomie.png", invert: false },
  { name: "Malta Guinness", src: "/maltaGuiness.png", invert: false },
  { name: "Orijin", src: "/orijin.png", invert: false },
  { name: "Lush Hair", src: "/lushHair.png", invert: false },
  { name: "Leadway", src: "/Leadwayy.png", invert: false },
  { name: "Argentil", src: "/argentil.png", invert: true },
  { name: "So&U", src: "/So&u.png", invert: false },
  { name: "The Hook", src: "/hook1.png", invert: true },
  { name: "Imatinations", src: "/imatination.png", invert: true },
];

export default function BrandMarquee() {
  return (
    <div className="brand-marquee" aria-label="Brands and agencies worked with">
      <div className="brand-marquee__label">
        <span className="brand-marquee__dot" aria-hidden="true" />
        <span>TRUSTED BY BRANDS &amp; AGENCIES</span>
      </div>

      <div className="brand-marquee__viewport">
        <div className="brand-marquee__track">
          {[0, 1].map((dup) => (
            <div
              className="brand-marquee__group"
              key={dup}
              aria-hidden={dup === 1}
            >
              {BRANDS.map((brand) => (
                <div
                  className={`brand-marquee__item ${brand.invert ? "is-invert" : "is-badge"}`}
                  key={`${dup}-${brand.name}`}
                >
                  <Image
                    src={brand.src}
                    alt={brand.name}
                    width={130}
                    height={48}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
