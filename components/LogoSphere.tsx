import Image from "next/image";

const LOGOS = [
  { src: "/Arjaa Libya for IT Solutions/arja.jpg", alt: "Arjaa Libya for IT Solutions" },
  { src: "/Bazooka Companies, Inc/1.webp", alt: "Bazooka" },
  { src: "/Dubai Municipality (DM)/dubai.jpg", alt: "Dubai Municipality" },
  { src: "/Giza Higher Institute of Engineering and Technology (GEI)/GEI.png", alt: "Giza Higher Institute of Engineering and Technology" },
  { src: "/Iraqi National Center for Spatial Data Management/ncd.png", alt: "Iraqi National Center for Spatial Data Management" },
  { src: "/Iraqi National Security Advisory (ISNA)/logo-ct3.png", alt: "Iraqi National Security Advisory" },
  { src: "/Kayan Modern Design/Kayan Ramadan Logo - 1.png", alt: "Kayan Modern Design" },
  { src: "/Khadra Al-Yamama Farms and Products/images.jpg", alt: "Khadra Al-Yamama Farms" },
  { src: "/Mohammed Ali Ziad Contracting Company for Architectural and Construction Contracting (MAZCO)/Mazco.png", alt: "MAZCO" },
  { src: "/Shueae Al-Iraq Information Technology Company/download.png", alt: "Shueae Al-Iraq" },
  { src: "/The Egyptian Contracting Co. (Al-Abd)/ECC.png", alt: "The Egyptian Contracting Co. (Al-Abd)" },
  { src: "/UNICEF/1.png", alt: "UNICEF" },
  { src: "/Tunisian Association for Digital Geographical Information  (ATIGNATIGEO)/1717599418978.jpg", alt: "Tunisian Association for Digital Geographical Information" },
];

// Each logo appears three times so the sphere's surface is evenly covered.
const TILES = [...LOGOS, ...LOGOS, ...LOGOS];

// Partner logos spread evenly over a spinning sphere (Fibonacci layout), pure CSS 3D.
export default function LogoSphere() {
  return (
    <div className="sphere-scene">
      <div className="sphere-body" aria-hidden="true" />
      <ul className="sphere">
        {TILES.map(({ src, alt }, i) => {
          const lat = (Math.asin(1 - (2 * (i + 0.5)) / TILES.length) * 180) / Math.PI;
          const lng = (i * 137.508) % 360;
          const copy = i >= LOGOS.length;
          return (
            <li
              key={i}
              aria-hidden={copy || undefined}
              className="sphere-tile"
              style={{ transform: `rotateY(${lng}deg) rotateX(${lat}deg) translateZ(var(--r))` }}
            >
              <Image src={src} alt={copy ? "" : alt} width={96} height={96} className="h-full w-full object-contain" />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
