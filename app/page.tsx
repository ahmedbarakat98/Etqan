"use client";
import {
  Map,
  MapControls,
  MapMarker,
  MarkerContent,
  MarkerPopup,
} from "@/components/ui/map";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Snowfall from "react-snowfall";
import DomeGallery from "@/components/DomeGallery";
import { PROJECTS } from "@/lib/projects";
import { accent } from "@/lib/accents";
import dynamic from "next/dynamic";
import ServicesSection from "@/components/services-section";

// Loaded on its own so three.js never delays the headline.
const HeroGlobe = dynamic(() => import("@/components/HeroGlobe"), { ssr: false });
const TerrainModel = dynamic(() => import("@/components/TerrainModel"), { ssr: false });

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center overflow-x-clip font-sans bg-black">
      {/* hero section */}

      <section className="flex min-h-screen w-full flex-col items-center gap-6 px-6 pb-10 pt-32 md:flex-row md:px-15">
        <div className="text-center text-white md:w-1/2 md:text-left">
          <h1 className="font-serif text-4xl tracking-tight text-balance lg:text-6xl">
            Geoinformatics Systems for a{" "}
            <span className="text-gradient">Dynamic World</span>
          </h1>
          <p className="mt-5 text-xl text-sky-300">
            Power Your Vision with Etqan
          </p>
        </div>
        <div className="h-[55vh] w-full md:h-[75vh] md:w-1/2">
          <HeroGlobe />
        </div>
      </section>
      {/* <Snowfall
          color="#FFF"
          snowflakeCount={200}
          speed={[0.5, 2]}
          wind={[-0.5, 2]}
        ></Snowfall> */}

      {/* how we are */}
      <Reveal className="w-full">
        <div className="w-full bg-black relative flex md:flex-row flex-col items-center justify-center py-10 px-4 ">
          <div className="h-[300px] w-full md:h-[360px] md:w-1/3">
            <TerrainModel />
          </div>
          <div className="md:w-2/3 w-full flex flex-col p-6 md:p-12">
            <h2 className="mb-3 font-bold text-2xl text-[#1694CC]">
              Etqan for Geoinformatics Systems and Solutions
            </h2>
            <p className="mb-3 text-amber-50">
              Empowering Digital Transformation Through Geospatial Intelligence
              We deliver integrated geospatial systems, smart solutions, and
              large-scale digital transformation projects that enable
              governments, enterprises, and organizations to turn spatial data
              into actionable intelligence.
            </p>
            <p className="mb-3 text-amber-50">
              From GIS and urban planning to Digital Twin, AI, BIM Integration,
              and GeoAI, we build solutions that drive smarter decisions and
              real-world impact. Trusted by leading international organizations
              and government entities worldwide.
            </p>
            <h2 className="m-3 font-bold text-2xl text-[#1694CC]">
              Who We Are ?
            </h2>
            <p className="mb-3 text-amber-50">
              Etqan is a specialized geoinformatics company delivering
              end-to-end geospatial systems, consulting services, and
              intelligent solutions. We are not just a GIS provider — we are a
              strategic partner in spatial digital transformation, helping
              organizations optimize infrastructure, planning, and
              decision-making through advanced geospatial technologies.
            </p>
          </div>
        </div>
      </Reveal>
      {/* what we do */}
      <Reveal className="w-full">
        <div className="flex w-full flex-col items-center py-10">
          <h2 className="text-3xl font-bold text-center mb-4 text-white">
            <span className="text-gradient">What We Do</span>
          </h2>
          <p className="text-center text-2xl text-amber-50 px-10">
            We provide a full spectrum of geospatial solutions:
          </p>
          <ServicesSection />
        </div>
      </Reveal>
      {/* Our projects */}
      <Reveal className="w-full">
        <div className="flex w-full flex-col items-center py-10 px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-white">
            <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-center text-2xl text-amber-50 mb-8 px-6">
            Geospatial projects across the region
          </p>

          <div className="h-[380px] w-full max-w-6xl md:h-[560px]">
            <Map
              bounds={[[7, 21], [57, 38]]}
              fitBoundsOptions={{ padding: { top: 30, bottom: 30, left: 20, right: 60 } }}
              cooperativeGestures
            >
              {PROJECTS.map((project, i) => (
                <MapMarker
                  key={project.title}
                  longitude={project.lng}
                  latitude={project.lat}
                >
                  <MarkerContent>
                    <div style={accent(i)} className="map-pin" title={project.title} />
                  </MarkerContent>

                  <MarkerPopup className="w-72 overflow-hidden p-0">
                    <div className="relative h-28">
                      <Image
                        fill
                        sizes="288px"
                        src={project.image}
                        alt={project.title}
                        className="object-cover"
                      />
                      {project.sample && (
                        <span className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] text-slate-300">
                          Sample project
                        </span>
                      )}
                    </div>
                    <div style={accent(i)} className="space-y-1.5 p-3.5">
                      <span className="tint-text text-xs font-semibold uppercase tracking-wider">
                        {project.category}
                      </span>
                      <h3 className="font-semibold leading-tight text-white">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {project.location} · {project.year}
                      </p>
                      <p className="text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>
                    </div>
                  </MarkerPopup>
                </MapMarker>
              ))}

              <MapControls position="bottom-right" showZoom showFullscreen />
            </Map>
          </div>
        </div>
      </Reveal>
      {/* clients and partners */}
      <Reveal className="w-full">
        <div className="flex w-full flex-col items-center py-10 px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-white">
            <span className="text-gradient">Clients and Partners</span>
          </h2>
          <p className="text-center text-2xl text-amber-50 px-10">
            Trusted by leading organizations:
          </p>

          {/* our partners  */}
          <div style={{ width: "95vw", height: "100vh" }}>
            <DomeGallery
              fit={0.9}
              minRadius={600}
              maxVerticalRotationDeg={12}
              segments={34}
              dragDampening={1.2}
              grayscale
            />
          </div>
        </div>
      </Reveal>
    </div>
  );
}
