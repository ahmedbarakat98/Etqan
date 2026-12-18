"use client";

import { useEffect } from "react";

const MINIMUM_MS = 1500;

// Lifts the loading screen once the page is really ready; the CSS lifts it anyway after 6s.
export default function LoaderGate() {
  useEffect(() => {
    const loader = document.querySelector(".loader");
    if (!loader) return;
    const waitFor = (event: string) =>
      new Promise((resolve) => window.addEventListener(event, resolve, { once: true }));

    const minimum = new Promise((resolve) =>
      setTimeout(resolve, Math.max(0, MINIMUM_MS - performance.now())),
    );
    const pageLoaded = document.readyState === "complete" ? null : waitFor("load");
    // Pages with a 3D scene mark it with data-wait-scene; the scene says when it has drawn.
    const scene =
      document.querySelector("[data-wait-scene]") && !document.documentElement.dataset.sceneReady
        ? waitFor("scene-ready")
        : null;

    Promise.all([minimum, pageLoaded, document.fonts.ready, scene]).then(() =>
      loader.classList.add("is-done"),
    );
  }, []);

  return null;
}
