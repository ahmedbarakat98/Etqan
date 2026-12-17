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

export default function HeroGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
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
    others.forEach((end) => {
      const peak = home
        .clone()
        .add(end)
        .normalize()
        .multiplyScalar(1 + home.distanceTo(end) * 0.45);
      const curve = new QuadraticBezierCurve3(home, peak, end);
      globe.add(
        new Line(new BufferGeometry().setFromPoints(curve.getPoints(32)), arcMaterial),
      );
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
        label.style.opacity = facing ? "1" : "0";
        label.style.transform = `translate(${x}px, ${y}px) ${CLIENT_COUNTRIES[i].label}`;
      });
    };

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let heading = (-32 * Math.PI) / 180; // client countries face the viewer
    let elapsed = 0;
    let lastTime = 0;
    let dragX: number | null = null;

    const draw = () => {
      // Sway instead of spinning, so the client countries stay in view.
      globe.rotation.y = heading + Math.sin(elapsed * 0.3) * 0.25;
      render();
    };
    const tick = (time: number) => {
      // Capped so the globe does not jump after the loop was paused.
      if (dragX === null) elapsed += Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;
      draw();
    };

    const onPointerDown = (event: PointerEvent) => {
      dragX = event.clientX;
      canvas.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (dragX === null) return;
      heading += (event.clientX - dragX) * 0.005;
      dragX = event.clientX;
      if (reducedMotion) draw();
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
      camera.position.z = 3.7 / Math.min(camera.aspect, 1); // step back so narrow screens fit the globe
      camera.updateProjectionMatrix();
      draw();
    });
    resizeObserver.observe(container);

    // Stop drawing once the hero is scrolled away.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      renderer.setAnimationLoop(entry.isIntersecting && !reducedMotion ? tick : null);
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
