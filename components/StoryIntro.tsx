"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// Loaded on their own so three.js never delays the headline.
const HeroGlobe = dynamic(() => import("@/components/HeroGlobe"), { ssr: false });
const TerrainModel = dynamic(() => import("@/components/TerrainModel"), { ssr: false });

const TERRAIN_CHAPTER = 2;
const CHAPTER_COUNT = 4;

// The home page opens as a story: the 3D scene stays pinned while each chapter scrolls past it.
export default function StoryIntro() {
  const [chapter, setChapter] = useState(0);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    // A chapter takes over once it crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setChapter(chapterRefs.current.indexOf(entry.target as HTMLElement));
        }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    chapterRefs.current.forEach((element) => element && observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const chapterProps = (index: number) => ({
    ref: (element: HTMLElement | null) => {
      chapterRefs.current[index] = element;
    },
    className: `story-chapter ${chapter === index ? "is-active" : ""}`,
  });

  return (
    <div className="relative w-full">
      <div data-wait-scene className="sticky top-0 h-[100svh] w-full md:ml-auto md:w-1/2">
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${chapter === TERRAIN_CHAPTER ? "opacity-0" : ""}`}
        >
          <HeroGlobe chapter={chapter} />
        </div>
        <div
          className={`absolute inset-0 flex items-start pt-20 transition-opacity md:items-center md:pt-0 duration-1000 ${chapter === TERRAIN_CHAPTER ? "" : "pointer-events-none opacity-0"}`}
        >
          <div className="h-[42%] w-full md:h-[60%]">
            <TerrainModel active={chapter === TERRAIN_CHAPTER} />
          </div>
        </div>
        <ol aria-hidden className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-3">
          {Array.from({ length: CHAPTER_COUNT }, (_, i) => (
            <li
              key={i}
              className={`size-2 rounded-full transition-all duration-500 ${chapter === i ? "scale-150 bg-sky-400" : "bg-white/25"}`}
            />
          ))}
        </ol>
      </div>

      <div className="relative -mt-[100svh] md:w-1/2">
        <section {...chapterProps(0)}>
          <div className="story-card text-white">
            <h1 className="font-serif text-4xl tracking-tight text-balance lg:text-6xl">
              Geoinformatics Systems for a <span className="text-gradient">Dynamic World</span>
            </h1>
            <p className="mt-5 text-xl text-sky-300">Power Your Vision with Etqan</p>
            <p className="mt-10 text-sm text-slate-400 motion-safe:animate-bounce">Scroll to explore ↓</p>
          </div>
        </section>

        <section {...chapterProps(1)}>
          <div className="story-card">
            <p className="tint-text text-sm font-semibold uppercase" style={{ "--accent": "#38bdf8" } as React.CSSProperties}>
              Chapter 1 · Where it starts
            </p>
            <h2 className="mb-3 mt-2 text-2xl font-bold text-[#1694CC] md:text-3xl">
              Etqan for Geoinformatics Systems and Solutions
            </h2>
            <p className="text-amber-50">
              Empowering Digital Transformation Through Geospatial Intelligence. We deliver integrated
              geospatial systems, smart solutions, and large-scale digital transformation projects that
              enable governments, enterprises, and organizations to turn spatial data into actionable
              intelligence.
            </p>
          </div>
        </section>

        <section {...chapterProps(2)}>
          <div className="story-card">
            <p className="tint-text text-sm font-semibold uppercase" style={{ "--accent": "#a3e635" } as React.CSSProperties}>
              Chapter 2 · Down to the ground
            </p>
            <h2 className="mb-3 mt-2 text-2xl font-bold text-[#1694CC] md:text-3xl">Who We Are</h2>
            <p className="mb-3 text-amber-50">
              Etqan is a specialized geoinformatics company delivering end-to-end geospatial systems,
              consulting services, and intelligent solutions. We are not just a GIS provider — we are a
              strategic partner in spatial digital transformation, helping organizations optimize
              infrastructure, planning, and decision-making through advanced geospatial technologies.
            </p>
            <p className="text-amber-50">
              From GIS and urban planning to Digital Twin, AI, BIM Integration, and GeoAI, we build
              solutions that drive smarter decisions and real-world impact.
            </p>
          </div>
        </section>

        <section {...chapterProps(3)}>
          <div className="story-card">
            <p className="tint-text text-sm font-semibold uppercase" style={{ "--accent": "#fbbf24" } as React.CSSProperties}>
              Chapter 3 · Across the region
            </p>
            <h2 className="mb-3 mt-2 text-2xl font-bold text-[#1694CC] md:text-3xl">
              Trusted by leading organizations
            </h2>
            <p className="text-amber-50">
              From Cairo to Libya, Tunisia, Iraq and the UAE, international organizations and government
              entities rely on Etqan to turn their spatial data into decisions.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
