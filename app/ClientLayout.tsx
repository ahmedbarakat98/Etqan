import Image from "next/image";
import logo from "../public/icon.png";
import LoaderGate from "@/components/LoaderGate";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* The page renders and loads underneath; LoaderGate lifts the overlay when it is ready. */}
      <div className="loader" aria-hidden="true">
        <div className="loader-globe">
          <svg viewBox="-100 -100 200 200" className="loader-grid">
            <circle r="98" pathLength="1" />
            <ellipse rx="70" ry="98" pathLength="1" />
            <ellipse rx="35" ry="98" pathLength="1" />
            <path d="M0 -98V98" pathLength="1" />
            <path d="M-98 0H98" pathLength="1" />
            <path d="M-85 -49H85" pathLength="1" />
            <path d="M-85 49H85" pathLength="1" />
            <g transform="rotate(-25)">
              <ellipse className="loader-orbit" rx="135" ry="38" />
              <circle className="loader-satellite" r="4" />
            </g>
          </svg>
          <Image src={logo} alt="" width={110} height={110} priority className="loader-logo" />
        </div>
      </div>
      <LoaderGate />
      {children}
    </>
  );
}
