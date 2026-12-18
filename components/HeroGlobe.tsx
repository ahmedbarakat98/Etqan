"use client";

import { useEffect, useRef } from "react";
import {
  BackSide,
  BufferGeometry,
  CircleGeometry,
  Group,
  InstancedMesh,
  Line,
  LineBasicMaterial,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  PerspectiveCamera,
  QuadraticBezierCurve3,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";
import landDots from "@/lib/land-dots.json";

const CLIENT_COUNTRIES = [
  { name: "Egypt", lat: 30.04, lng: 31.24, label: "translate(-50%, 10px)" },
  { name: "Libya", lat: 32.89, lng: 13.19, label: "translate(-50%, 10px)" },
  { name: "Tunisia", lat: 36.81, lng: 10.18, label: "translate(-50%, -30px)" },
  { name: "Iraq", lat: 33.31, lng: 44.36, label: "translate(-50%, -30px)" },
  { name: "UAE", lat: 25.2, lng: 55.27, label: "translate(-50%, 10px)" },
];

const toVector = (lat: number, lng: number, radius = 1) => {
  const phi = (lat * Math.PI) / 180;
  const theta = (lng * Math.PI) / 180;
  return new Vector3(
    Math.cos(phi) * Math.sin(theta),
    Math.sin(phi),
    Math.cos(phi) * Math.cos(theta),
  ).multiplyScalar(radius);
};

// Puts a flat disc on the surface, facing outwards.
const placeOnSurface = (object: Object3D, lat: number, lng: number, radius: number) => {
  object.position.copy(toVector(lat, lng, radius));
  object.lookAt(toVector(lat, lng, 2));
};

// Camera and arcs per story chapter: 0 whole world, 1 close on Egypt, 2 down to the ground, 3 the region.
const SHOTS = [
  { zoom: 1, arcs: 0, shown: 0 },
  { zoom: 0.62, arcs: 0, shown: 1 },
  { zoom: 0.36, arcs: 0, shown: 1 },
  { zoom: 0.85, arcs: 1, shown: CLIENT_COUNTRIES.length },
];
const FACE_CLIENTS = (-32 * Math.PI) / 180; // heading that turns the client countries to the viewer

// Tells the loading screen the scene has drawn (or cannot draw), so it can lift.
const markSceneReady = () => {
  document.documentElement.dataset.sceneReady = "1";
  window.dispatchEvent(new Event("scene-ready"));
};

export default function HeroGlobe({ chapter = 0 }: { chapter?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const chapterRef = useRef(chapter);

  useEffect(() => {
    chapterRef.current = chapter;
  }, [chapter]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      markSceneReady();
      return; // No WebGL: the headline stands on its own.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const canvas = renderer.domElement;
    canvas.className = "absolute inset-0 cursor-grab active:cursor-grabbing";
    canvas.style.touchAction = "pan-y"; // keep vertical page scrolling on touch
    container.prepend(canvas);

    const scene = new Scene();
    const camera = new PerspectiveCamera(35, 1, 0.1, 10);
    const globe = new Group();
    globe.rotation.x = 0.45;
    scene.add(globe);

    const dots = new InstancedMesh(
      new CircleGeometry(0.0085, 6),
      new MeshBasicMaterial({ color: "#1694cc" }),
      landDots.length,
    );
    const dot = new Object3D();
    landDots.forEach(([lat, lng], i) => {
      placeOnSurface(dot, lat, lng, 1);
      dot.updateMatrix();
      dots.setMatrixAt(i, dot.matrix);
    });
    globe.add(dots);
    // Hollow globe: the far side's dots face away from the camera, so draw their backs, dimmer.
    const farDots = new InstancedMesh(
      dots.geometry,
      new MeshBasicMaterial({ color: "#1694cc", side: BackSide, transparent: true, opacity: 0.25 }),
      landDots.length,
    );
    farDots.instanceMatrix = dots.instanceMatrix;
    globe.add(farDots);

    const highlight = new MeshBasicMaterial({ color: "#ffffff" });
    const markerGeometry = new CircleGeometry(0.02, 24);
    const arcMaterial = new LineBasicMaterial({ color: "#7dd3fc" });
    const markers = CLIENT_COUNTRIES.map(({ lat, lng }) => {
      const marker = new Mesh(markerGeometry, highlight);
      placeOnSurface(marker, lat, lng, 1.006);
      globe.add(marker);
      return marker;
    });
    const [home, ...others] = markers.map((marker) => marker.position);
    const arcs = others.map((end) => {
      const peak = home
        .clone()
        .add(end)
        .normalize()
        .multiplyScalar(1 + home.distanceTo(end) * 0.45);
      const curve = new QuadraticBezierCurve3(home, peak, end);
      const arc = new Line(new BufferGeometry().setFromPoints(curve.getPoints(32)), arcMaterial);
      globe.add(arc);
      return arc;
    });

    const point = new Vector3();
    const toCamera = new Vector3();
    const render = () => {
      renderer.render(scene, camera);
      markers.forEach((marker, i) => {
        const label = labelRefs.current[i];
        if (!label) return;
        marker.getWorldPosition(point);
        const facing = toCamera.copy(camera.position).sub(point).dot(point) > 0.15;
        point.project(camera);
        const x = ((point.x + 1) / 2) * container.clientWidth;
        const y = ((1 - point.y) / 2) * container.clientHeight;
        label.style.opacity = facing && marker.visible ? "1" : "0";
        label.style.transform = `translate(${x}px, ${y}px) ${CLIENT_COUNTRIES[i].label}`;
      });
    };

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let heading = FACE_CLIENTS + 1.2;
    let zoom = 1;
    let arcProgress = 0;
    let baseDistance = 3.7;
    let lastTime = 0;
    let dragX: number | null = null;

    // Eases every value toward the current chapter's shot; step 1 jumps straight there.
    const update = (step: number, seconds: number) => {
      const shot = SHOTS[chapterRef.current] ?? SHOTS[0];
      if (chapterRef.current === 0) {
        if (dragX === null && !reducedMotion) heading += seconds * 0.15; // the world turns
      } else if (dragX === null) {
        const offset = FACE_CLIENTS - heading;
        heading += Math.atan2(Math.sin(offset), Math.cos(offset)) * step; // shortest way round
      }
      zoom += (shot.zoom - zoom) * step;
      arcProgress += (shot.arcs - arcProgress) * step;
      globe.rotation.y = heading;
      camera.position.z = baseDistance * zoom;
      arcs.forEach((arc) => arc.geometry.setDrawRange(0, Math.round(arcProgress * 33)));
      markers.forEach((marker, i) => (marker.visible = i < shot.shown));
      render();
    };
    const tick = (time: number) => {
      // Capped so the globe does not jump after the loop was paused.
      const seconds = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;
      update(reducedMotion ? 1 : 1 - Math.exp(-seconds * 2.5), seconds);
    };

    const onPointerDown = (event: PointerEvent) => {
      dragX = event.clientX;
      canvas.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (dragX === null) return;
      heading += (event.clientX - dragX) * 0.005;
      dragX = event.clientX;
    };
    const onPointerEnd = () => {
      dragX = null;
    };
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerEnd);
    canvas.addEventListener("pointercancel", onPointerEnd);

    const resizeObserver = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = container;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight);
      camera.aspect = clientWidth / clientHeight;
      baseDistance = 3.7 / Math.min(camera.aspect, 1); // step back so narrow screens fit the globe
      camera.updateProjectionMatrix();
      update(0, 0);
      markSceneReady();
    });
    resizeObserver.observe(container);

    // Stop drawing once the story is scrolled away.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      renderer.setAnimationLoop(entry.isIntersecting ? tick : null);
    });
    visibilityObserver.observe(container);

    return () => {
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse((object) => {
        if (object instanceof Mesh || object instanceof Line) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      dots.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`Globe showing the countries of Etqan's clients: ${CLIENT_COUNTRIES.map((c) => c.name).join(", ")}`}
      className="relative h-full w-full select-none overflow-hidden"
    >
      {CLIENT_COUNTRIES.map(({ name }, i) => (
        <span
          key={name}
          ref={(element) => {
            labelRefs.current[i] = element;
          }}
          className="pointer-events-none absolute left-0 top-0 text-sm font-semibold text-white opacity-0 [text-shadow:0_0_4px_#000,0_0_8px_#000]"
        >
          {name}
        </span>
      ))}
    </div>
  );
}
