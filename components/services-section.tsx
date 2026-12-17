"use client";

import { useEffect, useState } from "react";
import { Globe, Map, Building2, Cpu, Brain, Layers, Code, Database } from "lucide-react";
import { accent } from "@/lib/accents";

const services = [
  {
    title: "Geospatial Systems Development",
    description:
      "Design and development of advanced GIS platforms, spatial databases, and scalable geospatial infrastructures.",
    icon: Globe,
  },
  {
    title: "GIS Consulting & Spatial Analysis",
    description: "Advanced spatial analytics and decision support systems.",
    icon: Map,
  },
  {
    title: "Urban & Infrastructure Planning",
    description:
      "Smart urban design, city planning, and infrastructure development driven by data and modern technologies.",
    icon: Building2,
  },
  {
    title: "Digital Twin & Smart City Solutions",
    description: "Smart city modeling and real-time simulation systems.",
    icon: Cpu,
  },
  {
    title: "AI, GeoAI & Data-Driven Systems",
    description: "AI-powered geospatial intelligence and data insights.",
    icon: Brain,
  },
  {
    title: "BIM & GIS Integration",
    description:
      "Advanced integration of BIM and GIS environments for spatial modeling, asset management, and infrastructure analytics.",
    icon: Layers,
  },
  {
    title: "Custom Software & Spatial Applications",
    description: "Tailored geospatial applications and platforms.",
    icon: Code,
  },
  {
    title: "Large-Scale Project Implementation",
    description: "End-to-end implementation of national-scale solutions.",
    icon: Database,
  },
];

// Services drawn as a stack of GIS map layers; the stack opens at the selected one.
export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % services.length), 4000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="mx-auto grid w-full max-w-6xl items-center gap-6 px-6 py-12 md:grid-cols-2 md:gap-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="layer-scene" aria-hidden="true">
        <div className="layer-stack" style={{ "--n": services.length } as React.CSSProperties}>
          {services.map(({ title, icon: Icon }, i) => (
            <div
              key={title}
              className={`layer ${i === active ? "is-active" : ""} ${i < active ? "is-raised" : ""}`}
              style={{ ...accent(i), "--i": i } as React.CSSProperties}
            >
              <Icon />
            </div>
          ))}
        </div>
      </div>

      <ul className="space-y-1.5">
        {services.map(({ title, description }, i) => {
          const isActive = i === active;
          return (
            <li key={title} style={accent(i)}>
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-colors duration-300 ${
                  isActive ? "tint-card" : "border-transparent hover:bg-white/5"
                }`}
              >
                <span className="tint-text w-6 text-sm font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`font-semibold ${isActive ? "text-white" : "text-slate-400"}`}>
                  {title}
                </span>
              </button>
              <div
                className="grid transition-[grid-template-rows] duration-500 ease-out"
                style={{ gridTemplateRows: isActive ? "1fr" : "0fr" }}
              >
                <p className="overflow-hidden pl-14 pr-4 text-sm leading-relaxed text-slate-300">
                  <span className="block pb-3 pt-2">{description}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
