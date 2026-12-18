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
import ServicesSection from "@/components/services-section";
import StoryIntro from "@/components/StoryIntro";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center overflow-x-clip font-sans bg-black">
      <StoryIntro />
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
